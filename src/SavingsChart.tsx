import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

type ChartItem = {
  name: string;
  savings: number;
};

type Props = {
  data: ChartItem[];
};

const money = (n: number) =>
  n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  });

export default function SavingsChart({ data }: Props) {
  return (
    <div className="panel chart-panel">
      <div className="panel-title">
        <div>
          <div className="section-kicker">SAVINGS CONTRIBUTION</div>
          <h2>Where savings come from</h2>
        </div>
        <span className="muted-tag">USD / MONTH</span>
      </div>

      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={310}>
          <BarChart
            data={data}
            margin={{ top: 12, right: 18, left: 0, bottom: 48 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#263044"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              interval={0}
              height={70}
              angle={-22}
              textAnchor="end"
              tick={{ fill: '#8c99ae', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#8c99ae', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: '#121a2b',
                border: '1px solid #29354b',
                borderRadius: 12,
                color: '#fff',
              }}
              formatter={(v: any) => money(Number(v))}
            />
            <Bar dataKey="savings" radius={[6, 6, 0, 0]}>
              {data.map((_, i) => (
                <Cell
                  key={i}
                  fill={['#8b7cff', '#4cc8b5', '#62a5ff', '#e3b86b', '#b18cff'][i % 5]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-foot">
        <span>Model sizing → cache → batch → routing → Meterline</span>
        <span>
          Meterline is an illustrative 20% residual-spend assumption
        </span>
      </div>
    </div>
  );
}