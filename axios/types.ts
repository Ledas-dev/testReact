export interface ApiResponse<T> {
  data?: T
}

export interface Git {
  url?: string
  repository_url?: string
  labels_url?: string
  comments_url?: string
  events_url?: string
  html_url?: string
  id?: number
  node_id?: string
  number?: number
  title?: string
  user: {
    login: string
    id?: number
    node_id?: string
    avatar_url?: string
    gravatar_id?: string
    url?: string
    html_url?: string
    followers_url?: string
    following_url?: string
    gists_url?: string
    starred_url?: string
    subscriptions_url?: string
    organizations_url?: string
    repos_url?: string
    events_url?: string
    received_events_url?: string
    type?: string
    user_view_type?: string
    site_admin?: boolean
  }
  labels?: Array<unknown>
  state?: string
  locked?: boolean
  assignee?: unknown | null
  assignees?: Array<unknown | null>
  milestone?: unknown | null
  comments?: number
  created_at?: Date
  updated_at?: Date
  closed_at?: unknown | null
  author_association?: string
  active_lock_reason?: unknown | null
  draft?: boolean
  pull_request?: {
    url?: string
    html_url?: string
    diff_url?: string
    patch_url?: string
    merged_at?: unknown | null
  }
  body?: string
  closed_by?: unknown | null
  reactions?: {
    url?: number
    total_count?: number
    "+1"?: number
    "-1"?: number
    laugh?: number
    hooray?: number
    confused?: number
    heart?: number
    rocket?: number
    eyes?: number
  }
  timeline_url?: string
  performed_via_github_app?: unknown | null
  state_reason?: unknown | null
}