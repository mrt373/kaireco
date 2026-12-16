

CREATE OR REPLACE FUNCTION get_category_spending(p_user_id uuid)
RETURNS TABLE (category text, currency text, total numeric)
LANGUAGE sql
AS $$
SELECT 
  tags.tag_name AS category,
  currency,
  SUM(price) AS total
FROM goods
JOIN goods_tags ON goods.goods_id = goods_tags.goods_id
JOIN tags ON goods_tags.tag_id = tags.tag_id
WHERE goods.user_id = p_user_id

GROUP BY tags.tag_name, currency
ORDER BY tags.tag_name $$;
