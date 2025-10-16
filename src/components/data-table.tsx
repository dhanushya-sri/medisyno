import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";

interface DataTableProps<TData> {
    columns: { accessorKey: keyof TData; header: string; cell?: (data: TData) => ReactNode }[];
    data: TData[];
    actionCell?: (data: TData) => ReactNode;
    emptyState: ReactNode;
}

export function DataTable<TData extends { id: string }>({ columns, data, actionCell, emptyState }: DataTableProps<TData>) {
    return (
        <Card>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            {columns.map((column) => (
                                <TableHead key={String(column.accessorKey)}>{column.header}</TableHead>
                            ))}
                            {actionCell && <TableHead className="text-right">Actions</TableHead>}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.length > 0 ? (
                            data.map((row) => (
                                <TableRow key={row.id}>
                                    {columns.map((column) => (
                                        <TableCell key={String(column.accessorKey)}>
                                            {column.cell ? column.cell(row) : (row[column.accessorKey] as ReactNode)}
                                        </TableCell>
                                    ))}
                                    {actionCell && <TableCell className="text-right">{actionCell(row)}</TableCell>}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length + (actionCell ? 1 : 0)} className="h-24 text-center">
                                    {emptyState}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
