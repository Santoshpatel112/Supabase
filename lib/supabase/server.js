import { createServerClient } from "@supabase/ssr";
export function creatClient(){
    return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
}