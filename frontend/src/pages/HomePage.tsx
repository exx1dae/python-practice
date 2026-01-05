import { Layout } from "@/pages/Layout";
import ProcessorWidget from "@/widgets/ProcessorWidget/ui";

const HomePage = () => {
  return (
    <Layout className="flex flex-col items-center justify-center">
      <ProcessorWidget />
    </Layout>
  );
};

export default HomePage;
