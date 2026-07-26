import { motion, useScroll } from 'framer-motion';
import { ErrorBoundary } from './ErrorBoundary';
// import { Animacoes } from './Animacoes';
// import { styles } from "../css/styles.module.css";

export default function ExMotion() {
  const { scrollYProgress } = useScroll();
  return (
    <section className="flex flex-col items-center justify-center min-h-screen">
      <motion.div
        className="bg-linear-to-r from-blue-500 to-purple-500 fixed top-0 left-0 right-0 h-1.5 "
        style={{
          scaleX: scrollYProgress,
          originX: 0,
        }}
      ></motion.div>
      <ErrorBoundary></ErrorBoundary>

      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Bem-Vindo ao React-Roadmap
      </motion.h1>

      <motion.button
        type="button"
        whileHover={{ scale: 1.1, backgroundColor: '#4ade80' }}
        whileTap={{ scale: 0.9 }}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Clique aqui
      </motion.button>

      {/* Efeito de Loading */}

      <h2 className="text-xl font-bold mb-4">Efeitos de Loading</h2>
      <article className="flex gap-4 items-center justify-center">
        <div className="flex gap-2">span.</div>
        <motion.div
          animate={{ scale: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-4 w-24 h-24 bg-lime-500 rounded-full overflow-hidden"
        ></motion.div>

        <motion.div
          animate={{ rotate: [0, 360, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="w-14 h-14 border-8 rounded-full border-slate-800 border-t-orange-400 border-b-orange-400"
        ></motion.div>
      </article>

      <ul>
        {['Item 1', 'Item 2', 'Item 3'].map((item, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, once: true, delay: index }}
          >
            {item}
          </motion.li>
        ))}
      </ul>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore
        quisquam quo quas assumenda animi aliquid voluptates, tenetur
        reprehenderit corrupti soluta expedita reiciendis unde, recusandae,
        optio fugiat laudantium qui. Maxime fugit quis, blanditiis cum ipsa
        optio itaque veniam odit aperiam, laborum cupiditate magni error tempore
        ad vel odio commodi voluptate praesentium, repellendus nihil corporis
        minus eius quaerat recusandae. Sed, adipisci quam. Eaque nihil ipsa
        dolor! Saepe expedita incidunt odit, ullam necessitatibus eligendi cum!
        Deserunt dignissimos voluptates incidunt delectus natus culpa maiores
        possimus, odit accusamus et necessitatibus suscipit quo quia. Aspernatur
        quis asperiores voluptatibus at quas ut eum blanditiis animi sint
        tempora. Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Tempore quisquam quo quas assumenda animi aliquid voluptates, tenetur
        reprehenderit corrupti soluta expedita reiciendis unde, recusandae,
        optio fugiat laudantium qui. Maxime fugit quis, blanditiis cum ipsa
        optio itaque veniam odit aperiam, laborum cupiditate magni error tempore
        ad vel odio commodi voluptate praesentium, repellendus nihil corporis
        minus eius quaerat recusandae. Sed, adipisci quam. Eaque nihil ipsa
        dolor! Saepe expedita incidunt odit, ullam necessitatibus eligendi cum!
        Deserunt dignissimos voluptates incidunt delectus natus culpa maiores
        possimus, odit accusamus et necessitatibus suscipit quo quia. Aspernatur
        quis asperiores voluptatibus at quas ut eum blanditiis animi sint
        tempora. Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Tempore quisquam quo quas assumenda animi aliquid voluptates, tenetur
        reprehenderit corrupti soluta expedita reiciendis unde, recusandae,
        optio fugiat laudantium qui. Maxime fugit quis, blanditiis cum ipsa
        optio itaque veniam odit aperiam, laborum cupiditate magni error tempore
        ad vel odio commodi voluptate praesentium, repellendus nihil corporis
        minus eius quaerat recusandae. Sed, adipisci quam. Eaque nihil ipsa
        dolor! Saepe expedita incidunt odit, ullam necessitatibus eligendi cum!
        Deserunt dignissimos voluptates incidunt delectus natus culpa maiores
        possimus, odit accusamus et necessitatibus suscipit quo quia. Aspernatur
        quis asperiores voluptatibus at quas ut eum blanditiis animi sint
        tempora. Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Tempore quisquam quo quas assumenda animi aliquid voluptates, tenetur
        reprehenderit corrupti soluta expedita reiciendis unde, recusandae,
        optio fugiat laudantium qui. Maxime fugit quis, blanditiis cum ipsa
        optio itaque veniam odit aperiam, laborum cupiditate magni error tempore
        ad vel odio commodi voluptate praesentium, repellendus nihil corporis
        minus eius quaerat recusandae. Sed, adipisci quam. Eaque nihil ipsa
        dolor! Saepe expedita incidunt odit, ullam necessitatibus eligendi cum!
        Deserunt dignissimos voluptates incidunt delectus natus culpa maiores
        possimus, odit accusamus et necessitatibus suscipit quo quia. Aspernatur
        quis asperiores voluptatibus at quas ut eum blanditiis animi sint
        tempora. Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Tempore quisquam quo quas assumenda animi aliquid voluptates, tenetur
        reprehenderit corrupti soluta expedita reiciendis unde, recusandae,
        optio fugiat laudantium qui. Maxime fugit quis, blanditiis cum ipsa
        optio itaque veniam odit aperiam, laborum cupiditate magni error tempore
        ad vel odio commodi voluptate praesentium, repellendus nihil corporis
        minus eius quaerat recusandae. Sed, adipisci quam. Eaque nihil ipsa
        dolor! Saepe expedita incidunt odit, ullam necessitatibus eligendi cum!
        Deserunt dignissimos voluptates incidunt delectus natus culpa maiores
        possimus, odit accusamus et necessitatibus suscipit quo quia. Aspernatur
        quis asperiores voluptatibus at quas ut eum blanditiis animi sint
        tempora.
      </p>
    </section>
  );
}
