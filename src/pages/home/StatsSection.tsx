import { icPorts, icTerminal, icVessel, icWorker } from '@/assets/images';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

// Counter Component
const Counter = ({ endValue, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const step = Math.ceil(endValue / (duration / 50)); // Calculate step increment
    const interval = 50; // Interval in milliseconds

    const counter = setInterval(() => {
      setCount((prev) => {
        if (prev + step >= endValue) {
          clearInterval(counter);
          return endValue; // Ensure the final value matches `endValue`
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(counter);
  }, [endValue, duration]);

  return <span>{count}</span>;
};

const StatsSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  const stats = [
    {
      icon: <img src={icWorker} className="h-10" alt="Operator" />,
      count: 101,
      label: 'OPERATORS',
    },
    {
      icon: <img src={icPorts} className="h-10" alt="Port" />,
      count: 870,
      label: 'PORTS',
    },
    {
      icon: <img src={icTerminal} className="h-10" alt="Terminal" />,
      count: 1007,
      label: 'TERMINALS',
    },
    {
      icon: <img src={icVessel} className="h-10" alt="Vessel" />,
      count: 5284,
      label: 'VESSELS',
    },
  ];

  return (
    <div className="w-full mb-10 flex justify-center items-center">
      <section className="bg-gray-100 w-[70%]">
        <div ref={ref} className="mx-auto text-center">
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 1 }}
          >
            {stats.map((stat, index) => {
              const key = index ** 2 + 1;
              return (
                <motion.div
                  key={key} // Combining label and index for a stable key
                  className="stat-card flex flex-col items-center"
                  initial={{ opacity: 0 }}
                  animate={
                    inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ delay: index * 0.3, duration: 0.8 }}
                >
                  {stat.icon}
                  <h3 className="text-xl font-bold mt-4">
                    {inView ? <Counter endValue={stat.count} /> : 0}
                  </h3>
                  <p className="text-xs font-medium mt-2">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default StatsSection;
