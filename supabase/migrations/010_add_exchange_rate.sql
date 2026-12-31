-- 1通貨あたりの円（JPYは1）
ALTER TABLE goods
ADD COLUMN exchange_rate numeric NOT NULL DEFAULT 1 CHECK (exchange_rate > 0);

-- 戻り値の列が変わるため、作り直す
DROP FUNCTION IF EXISTS get_yearly_spending(uuid);
CREATE FUNCTION get_yearly_spending(p_user_id uuid)
RETURNS TABLE (year numeric, total numeric)
LANGUAGE sql
AS $$
SELECT
  EXTRACT(YEAR FROM created_at) AS year,
  ROUND(SUM(price * exchange_rate)) AS total
FROM goods
WHERE user_id = p_user_id
GROUP BY EXTRACT(YEAR FROM created_at)
ORDER BY year $$;

DROP FUNCTION IF EXISTS get_category_spending(uuid);
CREATE FUNCTION get_category_spending(p_user_id uuid)
RETURNS TABLE (category text, total numeric)
LANGUAGE sql
AS $$
SELECT
  tags.tag_name AS category,
  ROUND(SUM(goods.price * goods.exchange_rate)) AS total
FROM goods
JOIN goods_tags ON goods.goods_id = goods_tags.goods_id
JOIN tags ON goods_tags.tag_id = tags.tag_id
WHERE goods.user_id = p_user_id
GROUP BY tags.tag_name
ORDER BY tags.tag_name $$;
