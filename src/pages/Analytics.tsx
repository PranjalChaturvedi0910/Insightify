import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Package, TrendingUp, DollarSign } from "lucide-react";

const Analytics = () => {
  // Mock data - would come from API
  const categoryData = [
    { category: "Furniture", count: 85 },
    { category: "Storage", count: 62 },
    { category: "Decor", count: 48 },
    { category: "Kitchen", count: 35 },
    { category: "Garden", count: 28 },
  ];

  const priceData = [
    { range: "< $20", value: 45, color: "hsl(263, 70%, 50%)" },
    { range: "$20-$50", value: 35, color: "hsl(270, 85%, 65%)" },
    { range: "$50-$100", value: 15, color: "hsl(180, 65%, 50%)" },
    { range: "> $100", value: 5, color: "hsl(280, 70%, 60%)" },
  ];

  const topProducts = [
    { name: "Dining Chair Set", views: 1247, category: "Furniture" },
    { name: "Shoe Rack", views: 892, category: "Storage" },
    { name: "Bathroom Vanity", views: 743, category: "Furniture" },
    { name: "Doormat", views: 621, category: "Decor" },
    { name: "TV Tray Set", views: 518, category: "Furniture" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
                Insightify Analytics
              </h1>
              <p className="text-sm text-muted-foreground">Product insights & trends</p>
            </div>
            <a 
              href="/" 
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              ← Back to Search
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="shadow-elevated border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Products
              </CardTitle>
              <Package className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">258</div>
              <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
            </CardContent>
          </Card>

          <Card className="shadow-elevated border-accent/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Avg. Price
              </CardTitle>
              <DollarSign className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">$47.82</div>
              <p className="text-xs text-muted-foreground mt-1">Per product</p>
            </CardContent>
          </Card>

          <Card className="shadow-elevated border-secondary/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Top Category
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-secondary">Furniture</div>
              <p className="text-xs text-muted-foreground mt-1">33% of inventory</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Category Distribution */}
          <Card className="shadow-elevated">
            <CardHeader>
              <CardTitle>Products by Category</CardTitle>
              <CardDescription>Distribution across main categories</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="category" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)"
                    }} 
                  />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Price Distribution */}
          <Card className="shadow-elevated">
            <CardHeader>
              <CardTitle>Price Distribution</CardTitle>
              <CardDescription>Product count by price range</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={priceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ range, percent }) => `${range}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {priceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)"
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Top Products Table */}
        <Card className="shadow-elevated">
          <CardHeader>
            <CardTitle>Top 5 Most Viewed Products</CardTitle>
            <CardDescription>Based on recommendation frequency</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Rank</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Product</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Category</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-muted-foreground">Views</th>
                  </tr>
                </thead>
                <tbody>
                  {topProducts.map((product, index) => (
                    <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary font-bold text-sm">
                          {index + 1}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-medium">{product.name}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
                          {product.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-semibold">{product.views.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Analytics;
