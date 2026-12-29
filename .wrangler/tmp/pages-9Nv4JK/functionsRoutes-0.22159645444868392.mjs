import { onRequestPost as __api_waitlist_ts_onRequestPost } from "/home/harun/projects/bob/site/functions/api/waitlist.ts"

export const routes = [
    {
      routePath: "/api/waitlist",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_waitlist_ts_onRequestPost],
    },
  ]