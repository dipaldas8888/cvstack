import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost">← Back Home</Button>
          </Link>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl">Resume Builder</CardTitle>
            <CardDescription>
              Create and customize your professional resume
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-6">
              You are now logged in and viewing the protected Resume Builder
              page.
            </p>
            <div className="space-y-3">
              <p className="text-sm">✅ Authentication: Active</p>
              <p className="text-sm">
                ✅ Route Protection: Enabled via Clerk middleware
              </p>
              <p className="text-sm">
                ✅ User must be logged in to access this page
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default page;
