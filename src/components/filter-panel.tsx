'use client';

import { useCallback } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { universities } from '@/lib/data';
import type { Event, Term, ApplicationType } from '@/lib/types';
import { Search, X } from 'lucide-react';
import { AppLogo } from './app-logo';

const terms: Term[] = ['HT24', 'VT25', 'HT25'];
const events: { value: Event, label: string }[] = [
    { value: 'SOK', label: 'Sista anmälningsdag' },
    { value: 'URV1', label: 'Urval 1' },
    { value: 'URV2', label: 'Urval 2' },
];
const types: ApplicationType[] = ['Program', 'Fristående kurs'];

interface FilterPanelProps {
  currentTerm?: string;
  currentEvent?: string;
  currentUniversity?: string;
  currentType?: string;
  currentQuery?: string;
}

export default function FilterPanel({
  currentTerm = 'HT25',
  currentEvent = 'URV2',
  currentUniversity,
  currentType,
  currentQuery = '',
}: FilterPanelProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (paramsToUpdate: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(paramsToUpdate).forEach(([name, value]) => {
        if (value) {
          params.set(name, value);
        } else {
          params.delete(name);
        }
      });
      return params.toString();
    },
    [searchParams]
  );
  
  const handleReset = () => {
    router.push(pathname);
  }

  return (
    <aside className="w-80 border-r bg-card p-6 hidden lg:flex flex-col gap-8 sticky top-16 h-[calc(100vh-4rem)]">
      <div className="space-y-4">
        <h2 className="text-2xl font-headline font-semibold">Filter</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Sök kurs/program..."
            className="pl-9"
            defaultValue={currentQuery}
            onChange={(e) => {
              const newQueryString = createQueryString({ q: e.target.value });
              router.push(`${pathname}?${newQueryString}`);
            }}
          />
        </div>
      </div>

      <div className="space-y-4">
        <Label htmlFor="term">Termin</Label>
        <Select
          value={currentTerm}
          onValueChange={(value) => {
            const newQueryString = createQueryString({ term: value });
            router.push(`${pathname}?${newQueryString}`);
          }}
        >
          <SelectTrigger id="term">
            <SelectValue placeholder="Välj termin" />
          </SelectTrigger>
          <SelectContent>
            {terms.map((term) => (
              <SelectItem key={term} value={term}>{term}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <Label htmlFor="event">Händelse</Label>
        <Select
          value={currentEvent}
          onValueChange={(value) => {
            const newQueryString = createQueryString({ event: value });
            router.push(`${pathname}?${newQueryString}`);
          }}
        >
          <SelectTrigger id="event">
            <SelectValue placeholder="Välj händelse" />
          </SelectTrigger>
          <SelectContent>
            {events.map((event) => (
              <SelectItem key={event.value} value={event.value}>{event.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <Label htmlFor="university">Lärosäte</Label>
        <Select
          value={currentUniversity}
          onValueChange={(value) => {
            const newQueryString = createQueryString({ university: value === 'all' ? '' : value });
            router.push(`${pathname}?${newQueryString}`);
          }}
        >
          <SelectTrigger id="university">
            <SelectValue placeholder="Alla lärosäten" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Alla lärosäten</SelectItem>
            {universities.map((uni) => (
              <SelectItem key={uni.id} value={uni.id}>{uni.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-4">
        <Label htmlFor="type">Typ</Label>
        <Select
          value={currentType}
          onValueChange={(value) => {
            const newQueryString = createQueryString({ type: value === 'all' ? '' : value });
            router.push(`${pathname}?${newQueryString}`);
          }}
        >
          <SelectTrigger id="type">
            <SelectValue placeholder="Alla typer" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Alla typer</SelectItem>
            {types.map((type) => (
              <SelectItem key={type} value={type}>{type}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <Button variant="ghost" onClick={handleReset} className="w-full">
        <X className="mr-2 h-4 w-4" />
        Nollställ filter
      </Button>
    </aside>
  );
}
