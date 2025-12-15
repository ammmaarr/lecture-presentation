import { SlideContainer } from "../components/SlideContainer";
import { AnimatedTitle } from "../components/AnimatedTitle";
import { motion } from "framer-motion";
import { Plus, Eye, Edit, Trash2 } from "lucide-react";

export const CRUDOperationsSlide = () => {
  const operations = [
    {
      icon: Plus,
      method: "POST",
      title: "CREATE",
      endpoint: "/todos",
      desc: "Add a new todo",
      color: "from-green-400 to-emerald-500",
      code: `fetch('/todos', {
  method: 'POST',
  body: JSON.stringify({
    title: 'Learn React',
    completed: false
  })
})`,
    },
    {
      icon: Eye,
      method: "GET",
      title: "READ",
      endpoint: "/todos",
      desc: "Fetch all todos",
      color: "from-blue-400 to-cyan-500",
      code: `fetch('/todos')
  .then(res => res.json())
  .then(data => setTodos(data))`,
    },
    {
      icon: Edit,
      method: "PUT",
      title: "UPDATE",
      endpoint: "/todos/:id",
      desc: "Modify existing todo",
      color: "from-orange-400 to-yellow-500",
      code: `fetch('/todos/1', {
  method: 'PUT',
  body: JSON.stringify({
    completed: true
  })
})`,
    },
    {
      icon: Trash2,
      method: "DELETE",
      title: "DELETE",
      endpoint: "/todos/:id",
      desc: "Remove a todo",
      color: "from-red-400 to-rose-500",
      code: `fetch('/todos/1', {
  method: 'DELETE'
})`,
    },
  ];

  return (
    <SlideContainer gradient="from-violet-950 via-purple-900 to-violet-950">
      <div className="container mx-auto p-6 max-w-7xl">
        <AnimatedTitle className="mb-16 text-center">
          The 4 CRUD Operations
        </AnimatedTitle>

        <div className="grid md:grid-cols-2 gap-6 max-h-3/4">
          {operations.map((op, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all h-full">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${op.color}`}
                    >
                      <op.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-black text-white">
                        {op.title}
                      </h3>
                      <p className="text-purple-300/70">{op.desc}</p>
                    </div>
                  </div>
                  <span
                    className={`px-4 py-2 rounded-full bg-gradient-to-r ${op.color} text-white font-bold text-sm`}
                  >
                    {op.method}
                  </span>
                </div>

                {/* Endpoint */}
                <div className="mb-4">
                  <p className="text-sm text-purple-400 mb-2 font-semibold">
                    Endpoint
                  </p>
                  <div className="bg-black/40 rounded-lg px-4 py-2 font-mono text-cyan-300">
                    {op.endpoint}
                  </div>
                </div>

                {/* Code Example */}
                <div>
                  <p className="text-sm text-purple-400 mb-2 font-semibold">
                    Example Code
                  </p>
                  <div className="bg-black/40 rounded-lg p-4 font-mono text-sm text-gray-300 overflow-x-auto">
                    <pre className="whitespace-pre-wrap">{op.code}</pre>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
};
