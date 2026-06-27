import { motion } from "framer-motion";

export function AboutUs() {
  return (
    <section className="flex justify-center px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl text-center"
      >
        <p className="text-gold-dark uppercase tracking-[0.3em] text-xs mb-4">Sobre nosotros</p>
        <span className="block w-16 h-px bg-gold mx-auto mb-5" />
        <h2 className="text-3xl sm:text-4xl mb-6">Una pasión por la perfumería de autor</h2>
        <p className="text-ink/60 leading-relaxed text-base sm:text-lg">
          En Perfumerie L&apos;Essence creemos que un perfume es mucho más que una fragancia: es
          una firma personal, un recuerdo y una forma de expresión. Por eso seleccionamos
          cuidadosamente cada pieza de nuestro catálogo —de casas de diseñador, perfumería árabe y
          nicho exclusivo— para ofrecerte únicamente aromas originales, de calidad excepcional y
          con el carácter que mereces.
        </p>
      </motion.div>
    </section>
  );
}
