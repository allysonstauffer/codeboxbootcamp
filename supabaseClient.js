import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://ogsgktwwpvzhogslyuae.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9nc2drdHd3cHZ6aG9nc2x5dWFlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk2MDgyNDYsImV4cCI6MjA3NTE4NDI0Nn0.qqu7dNCRKgCt4QMS6_89IiWQXoDJA85msumuH71nCLs"
);

export default supabase;

let { data, error } = await supabase.from("users").select("*")

