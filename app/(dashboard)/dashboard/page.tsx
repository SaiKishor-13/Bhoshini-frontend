import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen,PlayCircle, Award, Clock } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      
      {/* Welcome Header */}
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-zinc-900">Welcome back, Student</h1>
        <p className="text-zinc-500">You are making great progress. Let's master the next module.</p>
      </header>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-zinc-200 shadow-sm">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-emerald-100 p-3 text-emerald-600">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500">Fluency Score</p>
              <h3 className="text-2xl font-bold text-zinc-900">88%</h3>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-zinc-200 shadow-sm">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-indigo-100 p-3 text-indigo-600">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500">Words Mastered</p>
              <h3 className="text-2xl font-bold text-zinc-900">124</h3>
            </div>
          </CardContent>
        </Card>

        <Card className="border-zinc-200 shadow-sm">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-amber-100 p-3 text-amber-600">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500">Learning Streak</p>
              <h3 className="text-2xl font-bold text-zinc-900">5 Days</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Up Next Section - This links to the dynamic lessons we built! */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-zinc-800">Up Next</h2>
        
        <Card className="border-indigo-100 bg-white shadow-md overflow-hidden relative">
          <div className="absolute top-0 left-0 h-full w-2 bg-indigo-500"></div>
          <CardContent className="flex flex-col md:flex-row items-start md:items-center justify-between p-8 gap-6">
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-indigo-600 text-sm font-semibold uppercase tracking-wider">
                Module 1 • Alphabets
              </div>
              <h3 className="text-2xl font-bold text-zinc-900">Malayalam Alphabets</h3>
              <p className="text-zinc-500 max-w-md">
                Learn all Malayalam vowels and consonants with pronunciation guides. Master the script before moving to words and sentences.
              </p>
            </div>

            <Link href="/learn/alphabets">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 w-full md:w-auto h-14 px-8 text-lg rounded-xl shadow-lg shadow-indigo-200 hover:-translate-y-1 transition-all">
                <PlayCircle className="mr-2 h-6 w-6" /> Start Learning
              </Button>
            </Link>
            
          </CardContent>
        </Card>
      </section>

    </div>
  );
}