/* StreamHub Supabase adapter. It stays inert until backend-config.js is filled. */
(function () {
  'use strict';

  const config = window.STREAMHUB_CONFIG || {};
  const url = String(config.supabaseUrl || '').trim().replace(/\/$/, '');
  const anonKey = String(config.supabaseAnonKey || '').trim();
  const siteBase = String(config.siteUrl || 'https://matinmt.github.io/StreamHub/').replace(/\/?$/, '/');
  const authRedirect = path => {
    if (window.StreamHubRoutes?.local) {
      if (location.protocol === 'file:') return new URL(window.StreamHubRoutes.page(path), location.href).href;
      return new URL(window.StreamHubRoutes.page(path), new URL('./', location.href)).href;
    }
    return new URL(path, siteBase).href;
  };
  const validUrl = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url);
  let client = null;
  let user = null;
  let profile = null;
  let initError = null;
  let presenceChannel = null;
  let chatChannel = null;

  const dispatch = () => window.dispatchEvent(new CustomEvent('streamhub:auth-change', {
    detail: { configured: !!client, user, profile, error: initError }
  }));

  async function refreshProfile(nextUser) {
    user = nextUser || null;
    profile = null;
    if (client && user) {
      const { data, error } = await client.from('profiles')
        .select('id,username,display_name,avatar_url,cover_url,bio,role,is_banned,is_public,created_at')
        .eq('id', user.id).maybeSingle();
      if (!error) profile = data || null;
      else initError = error;
    }
    dispatch();
    return profile;
  }

  async function getProfileFor(userId) {
    if (!client || !userId) return null;
    const { data, error } = await client.from('profiles')
      .select('id,username,display_name,avatar_url,bio,role,is_banned,is_public')
      .eq('id', userId).maybeSingle();
    if (error) throw error;
    return data || null;
  }

  const api = {
    get configured() { return !!client; },
    get user() { return user; },
    get profile() { return profile; },
    get role() { return profile?.role || 'guest'; },
    get error() { return initError; },
    ready: null,
    async getPublicProfile(id) {
      if(!client||!id)return null;
      const {data:profile,error}=await client.from('profiles')
        .select('id,username,display_name,avatar_url,cover_url,bio,role,is_banned,is_public,created_at')
        .eq('id',id).maybeSingle();
      if(error)throw error;
      return profile && profile.is_public && !profile.is_banned ? profile : null;
    },

    async profileFollowStatus(id) {
      if(!client||!user)return false;
      const {data,error}=await client.from('profile_follows').select('profile_id').eq('follower_id',user.id).eq('profile_id',id).maybeSingle();
      if(error)throw error;return !!data;
    },
    async setProfileFollow(id,follow) {
      if(!client||!user)throw new Error('LOGIN_REQUIRED');
      const query=follow?client.from('profile_follows').insert({follower_id:user.id,profile_id:id}):
        client.from('profile_follows').delete().eq('follower_id',user.id).eq('profile_id',id);
      const {error}=await query;if(error)throw error;
    },
    async profileStats(id) {
      if (!client || !id) return null;
      const {data,error}=await client.rpc('streamhub_profile_stats',{p_profile_id:id});
      if(error)throw error;
      return data;
    },
    async recordProfileView(id, visitor) {
      if(!client)return;
      const {error}=await client.rpc('streamhub_record_profile_view',{p_profile_id:id,p_visitor_id:visitor});
      if(error)throw error;
    },

    async signIn(email, password) {
      if (!client) throw new Error('BACKEND_NOT_CONFIGURED');
      const { data, error } = await client.auth.signInWithPassword({ email: String(email).trim(), password });
      if (error) throw error;
      await refreshProfile(data.user);
      return data;
    },

    async signUp({ email, username, password }) {
      if (!client) throw new Error('BACKEND_NOT_CONFIGURED');
      const cleanUsername = String(username || '').trim().toLowerCase();
      if (!/^[a-z0-9_]{3,24}$/.test(cleanUsername)) throw new Error('USERNAME_INVALID');
      if (String(password || '').length < 10) throw new Error('PASSWORD_TOO_SHORT');
      const redirectTo = authRedirect('login?mode=signup-confirm');
      const { data, error } = await client.auth.signUp({
        email: String(email).trim(), password,
        options: { emailRedirectTo: redirectTo, data: { username: cleanUsername, display_name: cleanUsername } }
      });
      if (error) throw error;
      if (data.user && data.session) await refreshProfile(data.user);
      return data;
    },

    async signInWithGitHub() {
      if (!client) throw new Error('BACKEND_NOT_CONFIGURED');
      const { error } = await client.auth.signInWithOAuth({ provider: 'github', options: { redirectTo: authRedirect('home') } });
      if (error) throw error;
    },

    async resetPassword(email) {
      if (!client) throw new Error('BACKEND_NOT_CONFIGURED');
      const { error } = await client.auth.resetPasswordForEmail(String(email).trim(), { redirectTo: authRedirect('login?mode=recovery') });
      if (error) throw error;
    },

    async resendSignupConfirmation(email) {
      if (!client) throw new Error('BACKEND_NOT_CONFIGURED');
      const { error } = await client.auth.resend({
        type: 'signup',
        email: String(email).trim(),
        options: { emailRedirectTo: authRedirect('login?mode=signup-confirm') }
      });
      if (error) throw error;
    },

    async updatePassword(password) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      if (String(password || '').length < 10) throw new Error('PASSWORD_TOO_SHORT');
      const { error } = await client.auth.updateUser({ password });
      if (error) throw error;
    },

    async signOut() {
      if (!client) { user = null; profile = null; dispatch(); return; }
      const { error } = await client.auth.signOut();
      if (error) throw error;
      user = null; profile = null; dispatch();
    },

    async sendChat(streamId, body, replyTo=null) {
      if (!client) throw new Error('BACKEND_NOT_CONFIGURED');
      if (!user || !profile) throw new Error('LOGIN_REQUIRED');
      if (profile.is_banned) throw new Error('ACCOUNT_BANNED');
      const text = String(body || '').trim();
      if (!text || text.length > 500) throw new Error('MESSAGE_LENGTH');
      const { error } = await client.from('chat_messages').insert({ stream_id: Number(streamId), user_id: user.id, body: text, ...(replyTo?{reply_to:Number(replyTo)}:{}) });
      if (error) throw error;
    },

    async loadChat(streamId, limit = 60) {
      if (!client) return [];
      const fetchMessages = columns => client.from('chat_messages').select(columns)
        .eq('stream_id', Number(streamId)).order('created_at', { ascending: false }).limit(limit);
      let { data, error } = await fetchMessages('id,stream_id,user_id,body,created_at,reply_to');
      if (error && (error.code === '42703' || error.code === 'PGRST204')) {
        ({ data, error } = await fetchMessages('id,stream_id,user_id,body,created_at'));
      }
      if (error) throw error;
      const ids = [...new Set((data || []).map(row => row.user_id))];
      let profilesById = {};
      if (ids.length) {
        const result = await client.from('profiles').select('id,username,display_name,avatar_url').in('id', ids);
        if (!result.error) profilesById = Object.fromEntries((result.data || []).map(item => [item.id, item]));
      }
      return (data || []).reverse().map(row => ({ ...row, author: profilesById[row.user_id] || null }));
    },

    subscribeChat(streamId, onMessage) {
      if (!client) return () => {};
      if (chatChannel) client.removeChannel(chatChannel);
      chatChannel = client.channel(`streamhub-chat-${Number(streamId)}`)
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `stream_id=eq.${Number(streamId)}` }, async payload => {
          const row = payload.new;
          try { row.author = await getProfileFor(row.user_id); } catch (_) { row.author = null; }
          onMessage(row);
        }).subscribe();
      return () => { if (chatChannel) client.removeChannel(chatChannel); chatChannel = null; };
    },

    async joinPresence(streamId, onChange) {
      if (!client) return { leave: async () => {}, getViewers: () => [] };
      if (presenceChannel) await client.removeChannel(presenceChannel);
      const randomId = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const sessionKey = user?.id || `guest-${randomId}`;
      presenceChannel = client.channel(`streamhub-presence-${Number(streamId)}`, { config: { presence: { key: sessionKey } } });
      const viewers = () => {
        const unique = new Map();
        for (const [key, entries] of Object.entries(presenceChannel?.presenceState() || {})) {
          for (const item of entries) {
            const id = item.user_id || key;
            if (!unique.has(id)) unique.set(id, {id, username:item.username || 'Guest', avatar_url:item.avatar_url || null});
          }
        }
        return [...unique.values()];
      };
      presenceChannel.on('presence', { event: 'sync' }, () => onChange(viewers()));
      await new Promise(resolve => presenceChannel.subscribe(status => {
        if (status === 'SUBSCRIBED') {
          presenceChannel.track({ user_id: user?.id || null, username: profile?.display_name || profile?.username || 'Guest', avatar_url: profile?.avatar_url || null, online_at: new Date().toISOString() });
          resolve();
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') resolve();
      }));
      return {
        getViewers: viewers,
        leave: async () => { if (presenceChannel) await client.removeChannel(presenceChannel); presenceChannel = null; }
      };
    },

    async listStreams() {
      if (!client) return null;
      const { data, error } = await client.from('streams').select('*').order('id');
      if (error) throw error;
      return data || [];
    },

    async getOwnedStream() {
      if (!client || !user) return null;
      const { data, error } = await client.from('streams').select('*').eq('owner_id', user.id).maybeSingle();
      if (error) throw error;
      return data || null;
    },

    async updateStream(streamId, values) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const allowed = {};
      for (const key of ['title','category','description','thumbnail_url','avatar_url','chat_enabled']) {
        if (Object.hasOwn(values, key)) allowed[key] = values[key];
      }
      const { data, error } = await client.rpc('streamhub_admin_update_stream', { p_stream_id: Number(streamId), p_payload: allowed });
      if (error) throw error;
      return data;
    },

    async getChatSettings(streamId) {
      if (!client) return { slow_mode_seconds: 0, followers_only: false, banned_words: [] };
      const { data, error } = await client.from('stream_chat_settings').select('stream_id,slow_mode_seconds,followers_only,banned_words').eq('stream_id', Number(streamId)).maybeSingle();
      if (error) throw error;
      return data || { stream_id: Number(streamId), slow_mode_seconds: 0, followers_only: false, banned_words: [] };
    },

    async updateChatSettings(streamId, settings) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const { data, error } = await client.rpc('streamhub_admin_update_chat_settings', { p_stream_id: Number(streamId), p_payload: settings });
      if (error) throw error;
      return data;
    },

    async moderateChatMessage(messageId) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const { data, error } = await client.rpc('streamhub_moderate_chat_message', { p_message_id: Number(messageId) });
      if (error) throw error;
      return data;
    },

    async banUserAllChats(userId) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const {data,error}=await client.rpc('streamhub_ban_all_chats',{p_user_id:userId});
      if(error)throw error;return data;
    },

    async banChatUser(streamId, userId) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const { data, error } = await client.rpc('streamhub_ban_chat_user', { p_stream_id: Number(streamId), p_user_id: userId });
      if (error) throw error;
      return data;
    },

    async timeoutChatUser(streamId, userId, minutes = 10, reason = '') {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const { data, error } = await client.rpc('streamhub_timeout_chat_user', {
        p_stream_id: Number(streamId), p_user_id: userId, p_minutes: Number(minutes), p_reason: String(reason).slice(0, 500)
      });
      if (error) throw error;
      return data;
    },

    async createReport({ streamId = null, category = 'site', reason }) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const body = String(reason || '').trim();
      if (!body || body.length > 2000) throw new Error('REPORT_LENGTH');
      const { data, error } = await client.from('reports').insert({
        reporter_id: user.id, stream_id: streamId == null ? null : Number(streamId), category: String(category).slice(0, 80), reason: body
      }).select('id').single();
      if (error) throw error;
      return data;
    },

    async listMyTickets() {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const { data, error } = await client.from('support_tickets').select('id,subject,status,created_at,updated_at').eq('user_id',user.id).order('updated_at', { ascending: false }).limit(100);
      if (error) throw error;
      return data || [];
    },

    subscribeNotifications(onChange) {
      if(!client||!user)return ()=>{};
      const channel=client.channel('account-notifications-'+user.id)
       .on('postgres_changes',{event:'INSERT',schema:'public',table:'account_notifications',filter:'user_id=eq.'+user.id},onChange).subscribe();
      return ()=>client.removeChannel(channel);
    },

    async listNotifications() {
      if (!client || !user) return [];
      const {data,error}=await client.from('account_notifications').select('id,kind,title,body,ticket_id,read_at,created_at').eq('user_id',user.id).order('created_at',{ascending:false}).limit(50);
      if(error)throw error;
      return (data||[]).map(n=>({...n,title:n.kind==='support_reply'?'Support reply':n.title,message:n.body,time:n.created_at,read:!!n.read_at}));
    },
    async readNotifications(id=null) {
      if (!client || !user) return;
      let query=client.from('account_notifications').update({read_at:new Date().toISOString()}).eq('user_id',user.id).is('read_at',null);
      if(id!==null)query=query.eq('id',id);
      const {error}=await query;if(error)throw error;
    },

    async listTicketReplies(ticketId) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const { data, error } = await client.from('support_replies').select('id,ticket_id,author_id,body,created_at,profiles(username,display_name,role)').eq('ticket_id', Number(ticketId)).order('created_at');
      if (error) throw error;
      return data || [];
    },

    async createTicket(subject, body) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const title = String(subject || '').trim().slice(0, 120) || 'Support request';
      const message = String(body || '').trim();
      if (!message || message.length > 4000) throw new Error('TICKET_LENGTH');
      const { data: ticket, error } = await client.from('support_tickets').insert({ user_id: user.id, subject: title }).select('id').single();
      if (error) throw error;
      const { error: replyError } = await client.from('support_replies').insert({ ticket_id: ticket.id, author_id: user.id, body: message });
      if (replyError) throw replyError;
      return ticket;
    },

    async replyTicket(ticketId, body) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const message = String(body || '').trim();
      if (!message || message.length > 4000) throw new Error('TICKET_LENGTH');
      const { error } = await client.from('support_replies').insert({ ticket_id: Number(ticketId), author_id: user.id, body: message });
      if (error) throw error;
    },

    async closeTicket(ticketId) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const { data, error } = await client.rpc('streamhub_close_ticket', { p_ticket_id: Number(ticketId) });
      if (error) throw error;
      return data;
    },

    async listSupportTickets() {
      if (!client || !user || !['owner','admin','moderator'].includes(profile?.role)) throw new Error('STAFF_ONLY');
      const { data, error } = await client.from('support_tickets').select('id,user_id,subject,status,created_at,updated_at').order('updated_at', { ascending: false }).limit(300);
      if (error) throw error;
      return data || [];
    },

    async staffReplyTicket(ticketId, body) {
      if (!client || !user || !['owner','admin','moderator'].includes(profile?.role)) throw new Error('STAFF_ONLY');
      return api.replyTicket(ticketId, body);
    },

    async listReports() {
      if (!client || !user || !['owner','admin','moderator'].includes(profile?.role)) throw new Error('STAFF_ONLY');
      const { data, error } = await client.from('reports').select('id,reporter_id,stream_id,category,reason,status,assigned_to,created_at,updated_at').order('created_at', { ascending: false }).limit(300);
      if (error) throw error;
      return data || [];
    },

    async listModerationActions(page=0,size=25) {
      if (!client || !user || !['owner','admin','moderator'].includes(profile?.role)) throw new Error('STAFF_ONLY');
      const start=Math.max(0,Math.floor(page))*size;
      const { data, error } = await client.from('moderation_actions').select('id,actor_id,stream_id,action,details,created_at').order('created_at', { ascending: false }).order('id',{ascending:false}).range(start,start+size-1);
      if (error) throw error;
      return data || [];
    },

    async listUsers() {
      if (!client || !user || !['owner','admin'].includes(profile?.role)) throw new Error('STAFF_ONLY');
      const { data, error } = await client.from('profiles')
        .select('id,username,display_name,role,is_banned,created_at')
        .order('created_at', { ascending: false }).limit(500);
      if (error) throw error;
      return data || [];
    },

    async setUserRole(userId, role) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const { data, error } = await client.rpc('streamhub_set_user_role', { p_user_id: userId, p_role: role });
      if (error) throw error;
      return data;
    },

    async warnUser(userId, reason = '') {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const { data, error } = await client.rpc('streamhub_warn_user', { p_user_id: userId, p_reason: String(reason).slice(0, 500) });
      if (error) throw error;
      return data;
    },

    async getPresentation() {
      if (!client) return null;
      const {data,error}=await client.from('site_settings').select('key,value').in('key',['appearance','announcement']);
      if(error) throw error;
      return Object.fromEntries((data||[]).map(row=>[row.key,row.value]));
    },
    async setPresentation(key,value) {
      await api.ready;
      if(!client || !user || !['owner','admin'].includes(profile?.role)) throw new Error('OWNER_ADMIN_ONLY');
      const {data,error}=await client.rpc('streamhub_set_presentation',{p_key:key,p_value:value});
      if(error) throw error;
      return data;
    },
    async getMaintenance() {
      if (!client) return { enabled: false, message: '' };
      const { data, error } = await client.from('site_settings').select('value').eq('key', 'maintenance').maybeSingle();
      if (error) throw error;
      const value=data?.value||{enabled:false,message:''};
      const { data: schedule, error: scheduleError } = await client.from('site_update_schedule').select('enabled,message,ends_at').eq('singleton', true).maybeSingle();
      if (scheduleError && !['42P01','PGRST205'].includes(scheduleError.code)) throw scheduleError;
      const updateUntil=schedule?.ends_at||null;
      const updateActive=!!schedule?.enabled&&!!updateUntil&&new Date(updateUntil).getTime()>Date.now();
      return { ...value, enabled: !!value.enabled, update_until:updateActive?updateUntil:null, update_mode:updateActive };
    },

    async setSiteUpdate(enabled, until, message) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      if (!['owner','admin'].includes(profile?.role)) throw new Error('OWNER_ADMIN_ONLY');
      const { data, error } = await client.rpc('streamhub_set_site_update', { p_enabled: !!enabled, p_ends_at: until, p_message: String(message||'').slice(0,500) });
      if (error) throw error;
      return data;
    },

    async setMaintenance(enabled, message) {
      await api.ready;
      if (!client) throw new Error('BACKEND_NOT_CONFIGURED');
      if (!user) throw new Error('LOGIN_REQUIRED');
      const { data, error } = await client.rpc('streamhub_set_maintenance_mode', { p_enabled: !!enabled, p_message: String(message||'').slice(0,300) });
      if (error) throw error;
      return data;
    },

    async adminAction(action, streamId = null, payload = {}) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      if (!['owner','admin','moderator'].includes(profile?.role)) throw new Error('STAFF_ONLY');
      const { data, error } = await client.rpc('admin_action', { p_action: action, p_stream_id: streamId, p_payload: payload });
      if (error) throw error;
      return data;
    },

    async followStream(streamId) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const { error } = await client.from('follows').insert({ user_id: user.id, stream_id: Number(streamId) });
      if (error && error.code !== '23505') throw error;
    },

    async unfollowStream(streamId) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const { error } = await client.from('follows').delete().eq('user_id', user.id).eq('stream_id', Number(streamId));
      if (error) throw error;
    },

    async listFollows() {
      if (!client || !user) return [];
      const { data, error } = await client.from('follows').select('stream_id').eq('user_id', user.id);
      if (error) throw error;
      return (data || []).map(row => row.stream_id);
    },

    async updateOwnProfile(values) {
      if (!client || !user) throw new Error('LOGIN_REQUIRED');
      const allowed = {};
      for (const key of ['display_name','avatar_url','cover_url','bio','is_public']) if (Object.hasOwn(values, key)) allowed[key] = values[key];
      const { data, error } = await client.from('profiles').update(allowed).eq('id', user.id).select('id,username,display_name,avatar_url,cover_url,bio,role,is_banned,is_public').single();
      if (error) throw error;
      profile = data; dispatch(); return data;
    },

    onAuthStateChange(callback) {
      window.addEventListener('streamhub:auth-change', event => callback(event.detail));
    }
  };

  api.ready = (async () => {
    if (!validUrl || anonKey.length < 20) {
      initError = 'BACKEND_NOT_CONFIGURED';
      dispatch();
      return api;
    }
    try {
      const createClient = window.supabase?.createClient;
      if (!createClient) throw new Error('SUPABASE_SDK_UNAVAILABLE');
      client = createClient(url, anonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
        realtime: { params: { eventsPerSecond: 6 } }
      });
      client.auth.onAuthStateChange((_event, session) => {
        window.setTimeout(() => refreshProfile(session?.user || null), 0);
      });
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      await refreshProfile(data.session?.user || null);
    } catch (error) {
      client = null;
      initError = error?.message || 'BACKEND_CONNECTION_FAILED';
      dispatch();
    }
    return api;
  })();

  window.streamHubBackend = api;
})();
