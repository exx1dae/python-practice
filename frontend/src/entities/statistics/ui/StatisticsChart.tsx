import type { Statistics } from "../model/types";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

type StatisticsChartProps = {
  statistics: Statistics;
};

export const StatisticsChart = ({ statistics }: StatisticsChartProps) => {
  const { original, processed, changes } = statistics;

  const comparisonData = [
    {
      name: "Слов",
      Исходный: original.word_count,
      Обработанный: processed.word_count,
    },
    {
      name: "Предложений",
      Исходный: original.sentence_count,
      Обработанный: processed.sentence_count,
    },
    {
      name: "Символов",
      Исходный: original.character_count,
      Обработанный: processed.character_count,
    },
    {
      name: "Сред. длина слова",
      Исходный: Math.round(original.average_word_length * 10) / 10,
      Обработанный: Math.round(processed.average_word_length * 10) / 10,
    },
  ];

  const wordLengthData = Object.entries(processed.word_length_distribution)
    .map(([length, count]) => ({
      length: `${length} букв`,
      count,
    }))
    .slice(0, 10);

  const topWordsData = Object.entries(processed.top_words)
    .map(([word, count]) => ({
      word,
      count,
    }))
    .slice(0, 10);

  const sentenceLengthData = [
    { name: "Короткие (<10 слов)", value: processed.sentence_length_distribution.short },
    { name: "Средние (10-20 слов)", value: processed.sentence_length_distribution.medium },
    { name: "Длинные (≥20 слов)", value: processed.sentence_length_distribution.long },
  ].filter((item) => item.value > 0); // <--- Добавьте этот фильтр

  // Если данных нет вообще (пустой массив), можно добавить заглушку или не рендерить график
  if (sentenceLengthData.length === 0) {
    sentenceLengthData.push({ name: "Нет данных", value: 1 }); // Опционально
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Сравнение метрик</CardTitle>
          <CardDescription>Сравнение исходного и обработанного текста</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Исходный" fill="#8884d8" />
              <Bar dataKey="Обработанный" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Распределение длины слов</CardTitle>
            <CardDescription>Количество слов по длине</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={wordLengthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="length" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" name="Кол-во" fill="#0088FE" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Топ-10 самых частых слов</CardTitle>
            <CardDescription>Наиболее часто встречающиеся слова</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topWordsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="word" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="count" name="Кол-во" fill="#00C49F" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Распределение длины предложений</CardTitle>
          <CardDescription>Категоризация предложений по длине</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sentenceLengthData}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {sentenceLengthData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Изменения после обработки</CardTitle>
          <CardDescription>Процентные изменения метрик</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {changes.word_count_change > 0 ? "+" : ""}
                {changes.word_count_change}
              </div>
              <div className="text-sm text-muted-foreground">Слов</div>
              <div className="text-xs text-muted-foreground mt-1">
                ({changes.word_count_change_percent > 0 ? "+" : ""}
                {changes.word_count_change_percent.toFixed(1)}%)
              </div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {changes.sentence_count_change > 0 ? "+" : ""}
                {changes.sentence_count_change}
              </div>
              <div className="text-sm text-muted-foreground">Предложений</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {changes.character_count_change > 0 ? "+" : ""}
                {changes.character_count_change}
              </div>
              <div className="text-sm text-muted-foreground">Символов</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-orange-600">
                {processed.readability.flesch_reading_ease.toFixed(1)}
              </div>
              <div className="text-sm text-muted-foreground">Индекс читаемости</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
