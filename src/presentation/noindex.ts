/** Meta and response headers that keep account/private routes out of search. */
export const noindexRobotsMeta = {
  name: "robots",
  content: "noindex, nofollow",
} as const;

export const noindexRobotsHeaders = {
  "X-Robots-Tag": "noindex, nofollow",
} as const;
