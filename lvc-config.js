/* Public browser configuration only. Supabase publishable/anon key is designed for client use.
 * Never place service_role, webhook secrets, or private API keys in this file.
 */
window.LVC_PLATFORM_CONFIG = Object.freeze({
  supabaseUrl: 'https://piagfpnjiwpngbikkkfp.supabase.co',
  supabasePublishableKey: 'sb_publishable_G7GV4Yox1KkbjZtjnYxFAQ_kzo9V05a',
  // PRE-RELEASE: enrollment guard enabled on guarded course pages.
  // Deploy only after testing active enrollment and admin activation.
  // Static HTML can still be downloaded; this is not DRM or server-side protection.
  requireEnrollment: true,
  portalUrl: 'https://onsitelimavirtual.github.io/Lima-virtual-tecnologia/'
});
