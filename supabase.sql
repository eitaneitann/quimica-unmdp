create table progreso(id uuid primary key references auth.users on delete cascade, datos jsonb not null);
create table ranking(id uuid primary key references auth.users on delete cascade,
  apodo text not null check (char_length(apodo) between 2 and 20),
  prep int not null check (prep between 0 and 100),
  respuestas int not null check (respuestas >= 0),
  simulacro int not null check (simulacro between 0 and 100));
alter table progreso enable row level security;
alter table ranking enable row level security;
create policy "mio" on progreso for all to authenticated using (auth.uid()=id) with check (auth.uid()=id);
create policy "ver" on ranking for select using (true);
create policy "crear" on ranking for insert to authenticated with check (auth.uid()=id);
create policy "editar" on ranking for update to authenticated using (auth.uid()=id) with check (auth.uid()=id);
grant select, insert, update, delete on progreso to authenticated;
grant select on ranking to anon;
grant select, insert, update on ranking to authenticated;
