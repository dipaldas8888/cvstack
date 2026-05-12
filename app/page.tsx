import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl">Welcome to CVStack</CardTitle>
            <CardDescription>
              Build and manage your resume and cover letters with AI
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-gray-700">
              Your design system is ready. Start building your next component.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link href="/resumeBulider">
                <Button className="w-full py-6 text-lg">
                  📄 Resume Builder
                </Button>
              </Link>

              <Link href="/sign-in">
                <Button variant="outline" className="w-full py-6 text-lg">
                  🔑 Sign In
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
