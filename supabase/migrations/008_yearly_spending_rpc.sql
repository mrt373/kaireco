

CREATE OR REPLACE FUNCTION get_yearly_spending(p_user_id uuid)
RETURNS TABLE (year numeric, currency text, total numeric)
LANGUAGE sql
AS $$
SELECT 
  EXTRACT(YEAR FROM created_at) AS year,
  currency,
  SUM(price) AS total
FROM goods
WHERE user_id = p_user_id
GROUP BY EXTRACT(YEAR FROM created_at), currency
ORDER BY year $$;
