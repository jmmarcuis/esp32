import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardAnalytics() {
    return (
        <div className="container mx-auto py-10">
            <Card>
                <CardHeader>
                    <CardTitle>Dashboard Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center h-40">
                        <span className="text-muted-foreground text-lg">
                            Analytics data will appear here soon.
                        </span>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}