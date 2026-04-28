import { useEffect } from 'react';
import { AppLayout } from '@/components/layout';
import { KPICard } from '@/components/shared';
import { useClientStore, useAgreementStore } from '@/stores';
import { formatCurrency } from '@/lib/utils';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, Calendar, DollarSign, AlertCircle } from 'lucide-react';

export function FinancialPage() {
  const { clients, fetchClients } = useClientStore();
  const { agreements, fetchAgreements } = useAgreementStore();

  useEffect(() => {
    fetchClients();
    fetchAgreements();
  }, []);

  // Dados para gráficos
  const monthlyData = [
    { month: 'Jan', recebido: 8400, devido: 2400 },
    { month: 'Fev', recebido: 3200, devido: 1398 },
    { month: 'Mar', recebido: 2000, devido: 9800 },
    { month: 'Abr', recebido: 2780, devido: 3908 },
    { month: 'Mai', recebido: 1890, devido: 4800 },
    { month: 'Jun', recebido: 2390, devido: 3800 },
  ];

  const statusData = [
    { name: 'Em Dia', value: 12, fill: '#10b981' },
    { name: 'Atrasado', value: 6, fill: '#ef4444' },
  ];

  const categoryData = [
    { category: 'Elétrica', valor: 4200 },
    { category: 'Hidráulica', valor: 3100 },
    { category: 'Construção', valor: 2800 },
    { category: 'Educação', valor: 2100 },
    { category: 'Outros', valor: 1800 },
  ];

  // Calcular KPIs
  const totalRecebido = clients.reduce((sum, c) => sum + c.totalPaid, 0);
  const totalDue = clients.reduce((sum, c) => sum + c.totalDue, 0);
  const avgTicket = clients.length > 0 ? totalRecebido / clients.length : 0;

  return (
    <AppLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Financeiro</h1>
          <p className="text-muted-foreground mt-2">Análise detalhada de receitas e despesas</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <KPICard
            title="Total Recebido"
            value={formatCurrency(totalRecebido)}
            icon={<DollarSign size={32} />}
            variant="success"
            trend={15}
          />
          <KPICard
            title="Total Devido"
            value={formatCurrency(totalDue)}
            icon={<TrendingUp size={32} />}
            variant="warning"
          />
          <KPICard
            title="Ticket Médio"
            value={formatCurrency(avgTicket)}
            icon={<Calendar size={32} />}
            variant="primary"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Receita vs Devido */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4 text-foreground">Receita vs Devido (Últimos 6 meses)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '0.5rem',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="recebido"
                  stroke="var(--chart-1)"
                  name="Recebido"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="devido"
                  stroke="var(--chart-3)"
                  name="Devido"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Status de Clientes */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4 text-foreground">Status de Clientes</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Receita por Categoria */}
          <div className="bg-card border border-border rounded-lg p-6 lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4 text-foreground">Receita por Categoria de Serviço</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="category" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '0.5rem',
                  }}
                />
                <Bar dataKey="valor" fill="var(--chart-2)" name="Valor (R$)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
