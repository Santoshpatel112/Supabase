import { Value } from "@base-ui/react/autocomplete/index.parts";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
export async function creatClient(){
const cookiewStore=await cookies();
    return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ,{
        cookies {
            getAll(){
                return cookiewStore.getAll()
            },
            setAll(cookiestoset){
                try {
                    cookiestoset.foreach(({name,Value,Option})=>{cookiestoset.set(name,Value,Option)});
                } catch (error) {
                    
                }
            }
        }
    })
}