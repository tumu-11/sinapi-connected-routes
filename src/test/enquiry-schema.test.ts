import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry-schema";
const valid = {service:"travel",name:"Test Customer",email:"test@example.com",phone:"+257 62 010 000",message:"I would like travel information",trap:""};
describe("Genuine enquiry validation",()=>{
 it("accepts a valid service enquiry",()=>expect(enquirySchema.safeParse(valid).success).toBe(true));
 it("rejects invalid email",()=>expect(enquirySchema.safeParse({...valid,email:"invalid"}).success).toBe(false));
 it("requires meaningful name and message",()=>{expect(enquirySchema.safeParse({...valid,name:""}).success).toBe(false);expect(enquirySchema.safeParse({...valid,message:""}).success).toBe(false)});
 it("rejects unsupported service categories",()=>expect(enquirySchema.safeParse({...valid,service:"booking-engine"}).success).toBe(false));
 it("rejects oversized messages",()=>expect(enquirySchema.safeParse({...valid,message:"x".repeat(1501)}).success).toBe(false));
});
