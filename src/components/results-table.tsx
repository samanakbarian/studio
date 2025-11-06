'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUpDown, Download } from 'lucide-react';
import type { Course } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

type SortKey = keyof Course | '';

export default function ResultsTable({ data }: { data: Course[] }) {
  const [page, setPage] = React.useState(1);
  const [sortKey, setSortKey] = React.useState<SortKey>('applicants');
  const [sortOrder, setSortOrder] = React.useState<'asc' | 'desc'>('desc');
  const rowsPerPage = 10;
  const { toast } = useToast();

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      
      if (aVal === null) return 1;
      if (bVal === null) return -1;

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
      }
      return 0;
    });
  }, [data, sortKey, sortOrder]);

  const paginatedData = sortedData.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const totalPages = Math.ceil(data.length / rowsPerPage);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };
  
  const handleExport = () => {
    const headers = ["Lärosäte", "Kod", "Titel", "Typ", "Sökande", "Behöriga", "Antagna", "Reserver", "BI", "HP"];
    const csvRows = [headers.join(',')];

    for (const row of data) {
      const values = [
        row.university,
        row.code,
        `"${row.title.replace(/"/g, '""')}"`,
        row.type,
        row.applicants,
        row.eligible,
        row.admitted,
        row.reserves,
        row.meritBI ?? '',
        row.meritHP ?? '',
      ];
      csvRows.push(values.join(','));
    }

    const csvString = csvRows.join('\n');
    const blob = new Blob([`\uFEFF${csvString}`], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `statsanalys_export_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    toast({
      title: "Export slutförd",
      description: "Din CSV-fil har laddats ner.",
    });
  };

  const SortableHeader = ({ tKey, label }: { tKey: SortKey, label: string }) => (
    <TableHead>
      <Button variant="ghost" onClick={() => handleSort(tKey)}>
        {label}
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    </TableHead>
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Detaljerad Statistik</CardTitle>
        <Button onClick={handleExport} size="sm">
          <Download className="mr-2 h-4 w-4" />
          Exportera CSV
        </Button>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <SortableHeader tKey="title" label="Anmälningsalternativ" />
                <SortableHeader tKey="applicants" label="Sökande" />
                <SortableHeader tKey="eligible" label="Behöriga" />
                <SortableHeader tKey="admitted" label="Antagna" />
                <SortableHeader tKey="reserves" label="Reserver" />
                <SortableHeader tKey="meritBI" label="BI" />
                <SortableHeader tKey="meritHP" label="HP" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.length > 0 ? (
                paginatedData.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>
                        <div className="font-medium">{row.title}</div>
                        <div className="text-sm text-muted-foreground">{row.code} - {row.university}</div>
                    </TableCell>
                    <TableCell>{row.applicants.toLocaleString('sv-SE')}</TableCell>
                    <TableCell>{row.eligible.toLocaleString('sv-SE')}</TableCell>
                    <TableCell>{row.admitted.toLocaleString('sv-SE')}</TableCell>
                    <TableCell>{row.reserves.toLocaleString('sv-SE')}</TableCell>
                    <TableCell>{row.meritBI ?? '–'}</TableCell>
                    <TableCell>{row.meritHP ?? '–'}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center">
                    Inga resultat hittades.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center justify-end space-x-2 py-4">
          <span className="text-sm text-muted-foreground">
            Sida {page} av {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
          >
            Föregående
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage(page + 1)}
            disabled={page >= totalPages}
          >
            Nästa
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
