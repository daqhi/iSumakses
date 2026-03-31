-- 1. Enable pg_cron extension (This allows background scheduled jobs in PostgreSQL)
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- 2. Create the function that identifies and updates events that have passed
CREATE OR REPLACE FUNCTION update_past_events_status()
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  -- We use COALESCE to check end_date first, and fall back to start_date if it's null.
  -- Then compare it against current time natively.
  UPDATE programs
  SET status_override = 'past'
  WHERE 
    (COALESCE(end_date, start_date) < NOW())
    AND (status_override IS DISTINCT FROM 'past');
END;
$$;

-- 3. Schedule the cron job to run every hour at minute 0 (e.g. 1:00, 2:00, etc.)
-- This ensures the system automatically checks and converts events silently in the background
SELECT cron.schedule(
    'update-past-events-hourly', -- name of the cron job
    '0 * * * *',                 -- cron schedule format (minute 0 of every hour)
    'SELECT update_past_events_status();' 
);

-- 4. Create an INSERT/UPDATE trigger as well
-- This ensures if a user manually inputs or edits an event to a past date via the dashboard, 
-- it immediately flips to 'past' without waiting for the hourly cron job.
CREATE OR REPLACE FUNCTION set_past_status_on_insert_update()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
    IF (COALESCE(NEW.end_date, NEW.start_date) < NOW()) THEN
        NEW.status_override := 'past';
    END IF;
    RETURN NEW;
END;
$$;

-- Note: We drop it first in case you re-run the script
DROP TRIGGER IF EXISTS trigger_update_event_status_on_change ON programs;
CREATE TRIGGER trigger_update_event_status_on_change
    BEFORE INSERT OR UPDATE ON programs
    FOR EACH ROW
    EXECUTE FUNCTION set_past_status_on_insert_update();
