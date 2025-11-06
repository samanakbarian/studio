'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowDown, ArrowUp, Users, UserCheck, UserPlus, Star } from 'lucide-react';

interface KpiProps {
  kpis: {
    applicants: number;
    eligible: number;
    admitted: number;
    reserves: number;
  };
  prevKpis: {
    applicants: number;
    eligible: number;
    admitted: number;
    reserves: number;
  };
}

const Trend = ({ current, previous }: { current: number; previous: number }) => {
  if (previous === 0) return null;
  const change = ((current - previous) / previous) * 100;

  if (Math.abs(change) < 0.1) return null;

  const isPositive = change > 0;

  return (
    <p className={`text-xs text-muted-foreground flex items-center ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
      {isPositive ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
      {change.toFixed(1)}% vs föregående
    </p>
  );
};


export default function OverviewCards({ kpis, prevKpis }: KpiProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Totalt sökande</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{kpis.applicants.toLocaleString('sv-SE')}</div>
          <Trend current={kpis.applicants} previous={prevKpis.applicants} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Behöriga sökande</CardTitle>
          <UserCheck className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{kpis.eligible.toLocaleString('sv-SE')}</div>
          <Trend current={kpis.eligible} previous={prevKpis.eligible} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Antagna</CardTitle>
          <UserPlus className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{kpis.admitted.toLocaleString('sv-SE')}</div>
          <Trend current={kpis.admitted} previous={prevKpis.admitted} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Reserver</CardTitle>
          <Star className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{kpis.reserves.toLocaleString('sv-SE')}</div>
          <Trend current={kpis.reserves} previous={prevKpis.reserves} />
        </CardContent>
      </Card>
    </div>
  );
}
