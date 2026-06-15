-- Safe, repeatable seed data. Replace placeholder emails before production.

insert into public.departments (name, short_code)
values
  ('Mechanical Engineering', 'ME'),
  ('Electrical and Electronic Engineering', 'EEE'),
  ('Computer Science and Engineering', 'CSE'),
  ('Civil Engineering', 'CE'),
  ('Common Core', 'COMMON')
on conflict (short_code) do update set name = excluded.name;

insert into public.courses (course_code, course_name, department_id, semester)
select values_to_insert.course_code, values_to_insert.course_name, d.id, values_to_insert.semester
from (
  values
    ('ME 2201', 'Fluid Mechanics', 'ME', 3),
    ('ME 2203', 'Thermodynamics II', 'ME', 3),
    ('CSE 4103', 'C Programming', 'CSE', 1),
    ('ME 2105', 'Engineering Drawing', 'ME', 2),
    ('MATH 2101', 'Engineering Mathematics', 'COMMON', 2)
) as values_to_insert(course_code, course_name, department_code, semester)
join public.departments d on d.short_code = values_to_insert.department_code
on conflict (course_code, department_id) do update
set course_name = excluded.course_name, semester = excluded.semester;

insert into public.tags (name)
values ('Fluid Dynamics'), ('Midterm'), ('Illustrated'), ('Formula Sheet'), ('Previous Questions'), ('Solved'), ('Lab'), ('Reference')
on conflict (name) do nothing;

insert into public.allowed_emails (email, role, department, batch)
values
  ('admin@example.com', 'super_admin', 'Administration', 'Faculty'),
  ('student@example.com', 'member', 'Mechanical Engineering', 'ME-2024')
on conflict (email) do update
set role = excluded.role, department = excluded.department, batch = excluded.batch;

-- Sample records are added after at least one approved user has signed in,
-- preserving the required auth.users -> profiles foreign key chain.
do $$
declare
  sample_user uuid;
  fluid_course uuid;
  sample_note uuid;
begin
  select id into sample_user from public.profiles where status = 'active' order by created_at limit 1;
  select id into fluid_course from public.courses where course_code = 'ME 2201' limit 1;

  if sample_user is not null and fluid_course is not null and not exists (
    select 1 from public.notes where file_path = 'me/ME-2024/fluid-mechanics/sample/boundary-layer-theory.pdf'
  ) then
    insert into public.notes (
      title, description, course_id, uploader_id, department, batch, semester,
      teacher_name, note_type, file_name, file_path, file_size, mime_type,
      status, visibility, views, downloads, reviewed_by, reviewed_at
    ) values (
      'Boundary Layer Theory — Complete Lecture Notes',
      'Illustrated notes covering boundary layers, separation, and solved tutorial problems.',
      fluid_course, sample_user, 'Mechanical Engineering', 'ME-2024', 3,
      'Course Instructor', 'lecture', 'boundary-layer-theory.pdf',
      'me/ME-2024/fluid-mechanics/sample/boundary-layer-theory.pdf',
      6480000, 'application/pdf', 'approved', 'batch', 1284, 418, sample_user, now()
    ) returning id into sample_note;

    insert into public.note_tags (note_id, tag_id)
    select sample_note, id from public.tags where name in ('Fluid Dynamics', 'Midterm', 'Illustrated')
    on conflict do nothing;
  end if;
end $$;
