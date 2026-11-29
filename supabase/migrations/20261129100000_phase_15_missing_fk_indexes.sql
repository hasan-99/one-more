create index if not exists teams_home_area_city_idx
  on public.teams (home_area_id, city_id);

create index if not exists match_message_reports_reviewed_by_idx
  on public.match_message_reports (reviewed_by);
