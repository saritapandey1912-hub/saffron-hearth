import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DishCarousel from './components/DishCarousel';
import ScrollCinemaSection from './components/ScrollCinemaSection';
import ChefStorySection from './components/ChefStorySection';
import GallerySection from './components/GallerySection';
import MenuSection from './components/MenuSection';
import ReservationSection from './components/ReservationSection';
import OrderDrawer from './components/OrderDrawer';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Single render loop: Lenis smooth scroll driven by gsap.ticker
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.3,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((selector) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleAddToOrder = useCallback((dish, portion) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === dish.id && i.portion === portion);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...prev,
        {
          id: dish.id,
          name: dish.name,
          portion,
          price: dish.price,
          numericPrice: dish.numericPrice,
          image: dish.image,
          qty: 1,
        },
      ];
    });
  }, []);

  const handleReserveWithDish = useCallback(
    (dish) => {
      handleAddToOrder(dish, dish.portions[0]);
      scrollTo('#reserve');
    },
    [handleAddToOrder, scrollTo]
  );

  const handleUpdateQty = useCallback((id, portion, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id && i.portion === portion ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id, portion) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.portion === portion)));
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setDrawerOpen(true)}
        onScrollTo={scrollTo}
      />

      <main>
        <HeroSection onScrollTo={scrollTo} />
        <DishCarousel
          onAddToOrder={handleAddToOrder}
          onReserveWithDish={handleReserveWithDish}
        />
        <ScrollCinemaSection />
        <ChefStorySection onScrollTo={scrollTo} />
        <GallerySection />
        <MenuSection onAddToOrder={handleAddToOrder} />
        <ReservationSection cartItems={cart} onClearCart={() => setCart([])} />
      </main>

      <Footer />

      <OrderDrawer
        isOpen={drawerOpen}
        items={cart}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onProceedToReserve={() => {
          setDrawerOpen(false);
          scrollTo('#reserve');
        }}
      />
    </>
  );
}
