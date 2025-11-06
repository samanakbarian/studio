import type { Course, Event } from '@/lib/types';
import { courses, universities } from '@/lib/data';
import Header from '@/components/header';
import FilterPanel from '@/components/filter-panel';
import OverviewCards from '@/components/overview-cards';
import TrendsChart from '@/components/trends-chart';
import ResultsTable from '@/components/results-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Users, University, BookOpen } from 'lucide-react';
import type { ChartConfig } from '@/components/ui/chart';

export const revalidate = 3600; // Revalidate data every hour

export default function DashboardPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const term = searchParams?.term as string | undefined ?? 'HT25';
  const event = searchParams?.event as Event | undefined ?? 'URV2';
  const university = searchParams?.university as string | undefined;
  const type = searchParams?.type as string | undefined;
  const query = searchParams?.q as string | undefined;

  const filteredData = courses.filter((course) => {
    if (term && course.term !== term) return false;
    if (event && course.event !== event) return false;
    if (university && course.university !== university) return false;
    if (type && course.type !== type) return false;
    if (query && !course.title.toLowerCase().includes(query.toLowerCase()) && !course.code.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const getPreviousEventData = (currentEvent: Event, currentTerm: string) => {
    let prevEvent: Event | null = null;
    if (currentEvent === 'URV2') prevEvent = 'URV1';
    if (currentEvent === 'URV1') prevEvent = 'SOK';

    if (!prevEvent) return [];

    return courses.filter((course) => {
      if (currentTerm && course.term !== currentTerm) return false;
      if (prevEvent && course.event !== prevEvent) return false;
      if (university && course.university !== university) return false;
      if (type && course.type !== type) return false;
      if (query && !course.title.toLowerCase().includes(query.toLowerCase()) && !course.code.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }

  const previousEventData = getPreviousEventData(event, term);

  const calculateTotal = (data: Course[], key: keyof Course) => {
    return data.reduce((acc, curr) => acc + (Number(curr[key]) || 0), 0);
  };

  const kpis = {
    applicants: calculateTotal(filteredData, 'applicants'),
    eligible: calculateTotal(filteredData, 'eligible'),
    admitted: calculateTotal(filteredData, 'admitted'),
    reserves: calculateTotal(filteredData, 'reserves'),
  };

  const prevKpis = {
    applicants: calculateTotal(previousEventData, 'applicants'),
    eligible: calculateTotal(previousEventData, 'eligible'),
    admitted: calculateTotal(previousEventData, 'admitted'),
    reserves: calculateTotal(previousEventData, 'reserves'),
  };

  const universityTrendData = universities.map(uni => {
    const uniData = filteredData.filter(c => c.university === uni.id);
    const applicants = calculateTotal(uniData, 'applicants');
    const admitted = calculateTotal(uniData, 'admitted');
    return {
      university: uni.name,
      Sökande: applicants,
      Antagna: admitted,
    };
  }).sort((a, b) => b.Sökande - a.Sökande).slice(0, 10);
  
  const chartConfig: ChartConfig = {
    Sökande: {
      label: "Sökande",
      color: "hsl(var(--chart-1))",
    },
    Antagna: {
      label: "Antagna",
      color: "hsl(var(--chart-2))",
    },
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <FilterPanel
          currentTerm={term}
          currentEvent={event}
          currentUniversity={university}
          currentType={type}
          currentQuery={query}
        />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="space-y-6">
            <h1 className="text-3xl font-headline font-bold text-foreground">
              Översikt för {term} - {event}
            </h1>
            <OverviewCards kpis={kpis} prevKpis={prevKpis} />
            <div className="grid gap-6 lg:grid-cols-5">
              <Card className="lg:col-span-3">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart className="w-5 h-5" />
                    Sökande per lärosäte
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <TrendsChart data={universityTrendData} config={chartConfig} />
                </CardContent>
              </Card>
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Filtrerade Kurser</CardTitle>
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{filteredData.length}</div>
                      <p className="text-xs text-muted-foreground">Antal unika anmälningsalternativ</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Lärosäten</CardTitle>
                      <University className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{university ? 1 : universities.length}</div>
                      <p className="text-xs text-muted-foreground">Antal analyserade lärosäten</p>
                    </CardContent>
                  </Card>
              </div>
            </div>
            <ResultsTable data={filteredData} />
          </div>
        </main>
      </div>
    </div>
  );
}
