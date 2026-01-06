import { useState } from 'react';
import { Coffee, Sun, Moon, Cookie, ChevronRight, Info } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function SampleMenu() {
  const [activeDay, setActiveDay] = useState('senin');

  const days = [
    { id: 'senin', label: 'Senin' },
    { id: 'selasa', label: 'Selasa' },
    { id: 'rabu', label: 'Rabu' },
    { id: 'kamis', label: 'Kamis' },
    { id: 'jumat', label: 'Jumat' },
  ];

  const menuData = {
    senin: {
      breakfast: {
        name: 'Berry Overnight Oats',
        description: 'Rolled oats, greek yogurt, mixed berries, chia seeds, honey drizzle',
        calories: 350,
        protein: 15,
        carbs: 45,
        fat: 8,
        image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=600&q=80',
      },
      lunch: {
        name: 'Grilled Chicken Power Bowl',
        description: 'Grilled chicken breast, brown rice, roasted pumpkin, edamame, sesame dressing',
        calories: 450,
        protein: 35,
        carbs: 50,
        fat: 12,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
      },
      dinner: {
        name: 'Herb Crusted Salmon',
        description: 'Atlantic salmon, cauliflower mash, asparagus, lemon butter sauce',
        calories: 400,
        protein: 32,
        carbs: 25,
        fat: 18,
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80',
      },
      snack: {
        name: 'Peanut Butter Energy Balls',
        description: 'Oats, peanut butter, dark chocolate chips, honey',
        calories: 150,
        protein: 6,
        carbs: 18,
        fat: 7,
        image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&q=80',
      },
    },
    selasa: {
      breakfast: {
        name: 'Avocado Toast & Eggs',
        description: 'Sourdough bread, smashed avocado, poached eggs, cherry tomatoes',
        calories: 380,
        protein: 18,
        carbs: 35,
        fat: 20,
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80',
      },
      lunch: {
        name: 'Mediterranean Quinoa Bowl',
        description: 'Quinoa, grilled chicken, cucumber, olives, feta cheese, tzatziki',
        calories: 480,
        protein: 38,
        carbs: 45,
        fat: 16,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
      },
      dinner: {
        name: 'Beef Stir Fry',
        description: 'Lean beef strips, broccoli, bell peppers, ginger soy sauce, jasmine rice',
        calories: 420,
        protein: 34,
        carbs: 40,
        fat: 14,
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80',
      },
      snack: {
        name: 'Greek Yogurt Parfait',
        description: 'Greek yogurt, granola, honey, fresh berries',
        calories: 180,
        protein: 12,
        carbs: 22,
        fat: 5,
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',
      },
    },
    rabu: {
      breakfast: {
        name: 'Protein Smoothie Bowl',
        description: 'Banana, spinach, protein powder, almond milk, topped with granola',
        calories: 340,
        protein: 25,
        carbs: 42,
        fat: 8,
        image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&q=80',
      },
      lunch: {
        name: 'Grilled Fish Tacos',
        description: 'Grilled white fish, corn tortillas, cabbage slaw, lime crema',
        calories: 420,
        protein: 30,
        carbs: 48,
        fat: 12,
        image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&q=80',
      },
      dinner: {
        name: 'Chicken Breast with Sweet Potato',
        description: 'Herb roasted chicken, mashed sweet potato, steamed green beans',
        calories: 390,
        protein: 35,
        carbs: 35,
        fat: 10,
        image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600&q=80',
      },
      snack: {
        name: 'Mixed Nuts & Dried Fruits',
        description: 'Almonds, cashews, dried cranberries, dark chocolate chips',
        calories: 170,
        protein: 5,
        carbs: 16,
        fat: 11,
        image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&q=80',
      },
    },
    kamis: {
      breakfast: {
        name: 'Veggie Omelette',
        description: 'Three egg omelette with spinach, mushrooms, tomatoes, cheese',
        calories: 320,
        protein: 24,
        carbs: 8,
        fat: 22,
        image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=600&q=80',
      },
      lunch: {
        name: 'Teriyaki Salmon Bowl',
        description: 'Teriyaki glazed salmon, sushi rice, edamame, pickled ginger, seaweed',
        calories: 520,
        protein: 36,
        carbs: 55,
        fat: 18,
        image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=600&q=80',
      },
      dinner: {
        name: 'Turkey Meatballs',
        description: 'Lean turkey meatballs, zucchini noodles, marinara sauce, parmesan',
        calories: 380,
        protein: 32,
        carbs: 28,
        fat: 16,
        image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600&q=80',
      },
      snack: {
        name: 'Apple with Almond Butter',
        description: 'Fresh apple slices with natural almond butter',
        calories: 190,
        protein: 4,
        carbs: 25,
        fat: 10,
        image: 'https://images.unsplash.com/photo-1568702846914-96b305d2uj34?w=600&q=80',
      },
    },
    jumat: {
      breakfast: {
        name: 'Banana Pancakes',
        description: 'Oat flour pancakes, fresh banana, maple syrup, walnuts',
        calories: 360,
        protein: 12,
        carbs: 52,
        fat: 12,
        image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
      },
      lunch: {
        name: 'Thai Chicken Salad',
        description: 'Grilled chicken, mixed greens, mango, peanuts, Thai peanut dressing',
        calories: 440,
        protein: 34,
        carbs: 32,
        fat: 20,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
      },
      dinner: {
        name: 'Grilled Steak & Veggies',
        description: 'Sirloin steak, roasted vegetables, garlic herb butter',
        calories: 450,
        protein: 40,
        carbs: 20,
        fat: 24,
        image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80',
      },
      snack: {
        name: 'Protein Bar',
        description: 'Homemade protein bar with oats, whey, dark chocolate',
        calories: 160,
        protein: 15,
        carbs: 18,
        fat: 6,
        image: 'https://images.unsplash.com/photo-1622484212850-eb596d769eab?w=600&q=80',
      },
    },
  };

  const currentMenu = menuData[activeDay];
  const mealTypes = [
    { key: 'breakfast', label: 'Breakfast', icon: Coffee, time: '350 kcal' },
    { key: 'lunch', label: 'Lunch', icon: Sun, time: '450 kcal' },
    { key: 'dinner', label: 'Dinner', icon: Moon, time: '400 kcal' },
    { key: 'snack', label: 'Snack', icon: Cookie, time: '150 kcal' },
  ];

  const totalNutrition = {
    calories: Object.values(currentMenu).reduce((sum, meal) => sum + meal.calories, 0),
    protein: Object.values(currentMenu).reduce((sum, meal) => sum + meal.protein, 0),
    carbs: Object.values(currentMenu).reduce((sum, meal) => sum + meal.carbs, 0),
    fat: Object.values(currentMenu).reduce((sum, meal) => sum + meal.fat, 0),
  };

  return (
    <section id="menu" className="py-20 lg:py-28 bg-primary-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Menu Kami"
          title="Intip Menu Minggu Ini"
          subtitle="50+ variasi menu yang rotate setiap minggu. Tidak akan bosan!"
        />

        {/* Day Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white rounded-2xl p-2 shadow-lg">
            {days.map((day) => (
              <button
                key={day.id}
                onClick={() => setActiveDay(day.id)}
                className={`px-4 sm:px-6 py-2.5 rounded-xl font-semibold transition-all ${
                  activeDay === day.id
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-primary-50'
                }`}
              >
                {day.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {mealTypes.map((type) => {
            const meal = currentMenu[type.key];
            return (
              <div
                key={type.key}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={meal.image}
                    alt={meal.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow">
                      <type.icon className="w-4 h-4 text-primary-600" />
                      <span className="text-sm font-semibold text-gray-800">{type.label}</span>
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <div className="bg-primary-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                      {meal.calories} kcal
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-nunito text-lg font-bold text-gray-900 mb-2">
                    {meal.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{meal.description}</p>

                  {/* Nutrition Badge */}
                  <div className="flex items-center justify-between text-xs bg-gray-50 rounded-xl p-3">
                    <div className="text-center">
                      <div className="font-bold text-primary-600">{meal.protein}g</div>
                      <div className="text-gray-500">Protein</div>
                    </div>
                    <div className="w-px h-8 bg-gray-200" />
                    <div className="text-center">
                      <div className="font-bold text-accent-600">{meal.carbs}g</div>
                      <div className="text-gray-500">Carbs</div>
                    </div>
                    <div className="w-px h-8 bg-gray-200" />
                    <div className="text-center">
                      <div className="font-bold text-blue-600">{meal.fat}g</div>
                      <div className="text-gray-500">Fat</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Daily Total */}
        <div className="bg-white rounded-3xl shadow-xl p-6 lg:p-8 mb-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-nunito text-xl font-bold text-gray-900 mb-1">
                Total Nutrisi Hari {days.find((d) => d.id === activeDay)?.label}
              </h3>
              <p className="text-gray-600">Perfectly balanced untuk program Balanced</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:gap-8">
              <div className="text-center px-6 py-3 bg-primary-50 rounded-2xl">
                <div className="text-3xl font-bold text-primary-600">{totalNutrition.calories}</div>
                <div className="text-sm text-gray-600">kcal</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">{totalNutrition.protein}g</div>
                <div className="text-sm text-gray-500">Protein</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">{totalNutrition.carbs}g</div>
                <div className="text-sm text-gray-500">Carbs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">{totalNutrition.fat}g</div>
                <div className="text-sm text-gray-500">Fat</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA & Note */}
        <div className="text-center">
          <a
            href="#harga"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-primary-600/30 transition-all hover:-translate-y-1"
          >
            Lihat Full Menu 7 Hari
            <ChevronRight className="w-5 h-5" />
          </a>
          <div className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-500">
            <Info className="w-4 h-4" />
            <span>Menu subject to change berdasarkan seasonal ingredients. Kami selalu prioritaskan bahan lokal dan fresh.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
