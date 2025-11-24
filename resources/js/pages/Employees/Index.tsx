import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Megaphone } from 'lucide-react';
const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Employees',
        href: '/employees',
    },
];

interface Employee {
    id: number;
    name: string;
    address: number;
    phone: string;
}

interface PageProps {
    flash: {
        message?: string;
    };
    employees: Employee[];
}

export default function Index() {
    const { employees, flash } = usePage().props as unknown as PageProps;
    const { delete: destroy } = useForm();

    const handleDelete = (id: number, name: string) => {
        if (confirm(`Do you want to delete ${name} ?`)) {
            destroy(`/employees/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Employees" />
            <div className="m-4">
                <Link href={'employees/create'}>
                    <Button>Create a Employee</Button>
                </Link>
            </div>
            <div className="mx-4">
                <div>
                    {flash.message && (
                        <Alert>
                            <Megaphone className="h-4 w-4" />
                            <AlertTitle>Notification!</AlertTitle>
                            <AlertDescription>{flash.message}</AlertDescription>
                        </Alert>
                    )}
                </div>
            </div>
            <div className="m-4">
                {employees.length > 0 && (
                    <Table>
                        <TableCaption>
                            A list of your recent employees.
                        </TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Address</TableHead>
                                <TableHead>Phone</TableHead>
                                <TableHead className="text-center">
                                    Action
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {employees.map((employee) => (
                                <TableRow key={employee.id}>
                                    <TableCell className="font-medium">
                                        {employee.id}
                                    </TableCell>
                                    <TableCell>{employee.name}</TableCell>
                                    <TableCell>{employee.address}</TableCell>
                                    <TableCell>{employee.phone}</TableCell>
                                    <TableCell className="space-x-1 text-center">
                                        <Button
                                            onClick={() =>
                                                handleDelete(
                                                    employee.id,
                                                    employee.name,
                                                )
                                            }
                                        >
                                            Delete
                                        </Button>
                                        <Link
                                            href={`/employees/${employee.id}/edit`}
                                        >
                                            <Button>Edit</Button>
                                        </Link>
                                        <Link
                                            href={`/employees/${employee.id}`}
                                        >
                                            <Button>Show</Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </div>
        </AppLayout>
    );
}
