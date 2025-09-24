export function MarrakechSection() {
  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Discover Marrakech</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="text-pretty">
                Marrakech, the "Red City" of Morocco, is a mesmerizing blend of ancient traditions and modern luxury.
                Lose yourself in the labyrinthine souks of the medina, where the air is filled with the scent of spices
                and the sound of craftsmen at work.
              </p>
              <p className="text-pretty">
                From the iconic Jemaa el-Fnaa square that comes alive at sunset to the serene beauty of the Majorelle
                Gardens, Marrakech offers experiences that captivate all your senses. Our expert guides will take you
                beyond the tourist trails to discover hidden riads, authentic hammams, and local culinary treasures.
              </p>
              <p className="text-pretty">
                Whether you're exploring the architectural marvels of the Bahia Palace, bargaining in the bustling
                markets, or enjoying a traditional tagine under the stars, Marrakech promises memories that will last a
                lifetime.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="/placeholder-8v1bh.png"
              alt="Marrakech Tourism"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  )
}
