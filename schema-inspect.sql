SELECT json_build_object(
 'tables',(SELECT json_agg(table_name ORDER BY table_name)
           FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE'),
 'columns',(SELECT json_agg(row_to_json(c) ORDER BY c.table_name,c.ordinal_position)
  FROM (SELECT table_name,column_name,data_type,is_nullable,ordinal_position
        FROM information_schema.columns WHERE table_schema='public') c),
 'foreign_keys',(SELECT json_agg(row_to_json(f) ORDER BY f.table_name,f.column_name)
  FROM (SELECT tc.table_name,kcu.column_name,ccu.table_name AS referenced_table,
               ccu.column_name AS referenced_column,rc.delete_rule
        FROM information_schema.table_constraints tc
        JOIN information_schema.key_column_usage kcu
          ON tc.constraint_name=kcu.constraint_name AND tc.table_schema=kcu.table_schema
        JOIN information_schema.referential_constraints rc
          ON tc.constraint_name=rc.constraint_name AND tc.table_schema=rc.constraint_schema
        JOIN information_schema.constraint_column_usage ccu
          ON rc.unique_constraint_name=ccu.constraint_name AND rc.unique_constraint_schema=ccu.table_schema
        WHERE tc.constraint_type='FOREIGN KEY' AND tc.table_schema='public') f)
);
