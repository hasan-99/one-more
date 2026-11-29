begin;
create extension if not exists pgtap with schema extensions;

select plan(2);

select ok(
  exists (
    select 1
    from pg_catalog.pg_index index_row
    join pg_catalog.pg_class index_name on index_name.oid = index_row.indexrelid
    join pg_catalog.pg_class table_name on table_name.oid = index_row.indrelid
    join pg_catalog.pg_namespace table_schema on table_schema.oid = table_name.relnamespace
    where table_schema.nspname = 'public'
      and table_name.relname = 'teams'
      and index_name.relname = 'teams_home_area_city_idx'
      and index_row.indisvalid
  ),
  'the team area/city foreign key has a supporting index'
);

select ok(
  exists (
    select 1
    from pg_catalog.pg_index index_row
    join pg_catalog.pg_class index_name on index_name.oid = index_row.indexrelid
    join pg_catalog.pg_class table_name on table_name.oid = index_row.indrelid
    join pg_catalog.pg_namespace table_schema on table_schema.oid = table_name.relnamespace
    where table_schema.nspname = 'public'
      and table_name.relname = 'match_message_reports'
      and index_name.relname = 'match_message_reports_reviewed_by_idx'
      and index_row.indisvalid
  ),
  'the moderator reviewer foreign key has a supporting index'
);

select * from finish();
rollback;
