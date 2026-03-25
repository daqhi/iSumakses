import posthog from 'posthog-js'

// We only export the singleton instance. 
// Initialization happens in PostHogProvider.tsx to ensure it's client-side 
// and gets the correct environment variables.
export default posthog
