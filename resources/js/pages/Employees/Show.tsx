import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Show a Employee',
        href: '/employees/show',
    },
];

interface Employee {
    id: number;
    name: string;
    address: string;
    phone: string;
}

interface Props {
    employee: Employee;
}

export default function Show({ employee }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: employee.name,
        address: employee.address,
        phone: employee.phone,
    });

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Update a Product" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <form className="space-y-4">
                    <div className="gap-1.5">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            placeholder="Employee Name"
                            autoComplete="given-name"
                            value={data.name}
                            readOnly
                        ></Input>
                    </div>
                    <div className="gap-1.5">
                        <Label htmlFor="address">Address</Label>
                        <Input
                            id="address"
                            placeholder="Employee Address"
                            value={data.address}
                            readOnly
                        ></Input>
                    </div>
                    <div className="gap-1.5">
                        <Label htmlFor="phone">Phone</Label>
                        <Textarea
                            id="phone"
                            placeholder="Employee Phone"
                            value={data.phone}
                            readOnly
                        ></Textarea>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
