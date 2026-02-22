import { v } from "convex/values"
import { mutation, query } from "./_generated/server"

export const createUser = mutation({  // Ye Express ke app.post() jaisa hai.
    args : {  // ye body validation hai , Frontend se jab mutation call hoga tho data yha validate hoga or aayega 
     clerkId: v.string(),
    name: v.string(),
    email: v.string(),
    imageUrl: v.string(),    
    },
    handler : async(ctx,args) => { 
//   args -> req => body in the post api , ctx -> db connection

const existingUser = await ctx.db
                .query("users") // user tabel se
                 .withIndex("by_clerkId", // fast lookup
                     (q) => q.eq("clerkId", args.clerkId)) // where clause
                .unique(); // ek hi result do
                
if(existingUser) return existingUser._id;

// create user
return await ctx.db.insert("users",args)

    }
});

export const getUsers = query({
    args : {},
    handler : async (ctx) => {
        const currentUser = await ctx.auth.getUserIdentity();
        console.log("current user : ", currentUser);
        
        if (!currentUser) return [];

        const users = await ctx.db.query("users").collect();
console.log("users : ", users);

        return users.filter((user) => user.clerkId !== currentUser.subject);
    }
})
