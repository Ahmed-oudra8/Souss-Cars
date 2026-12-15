<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CarsSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function () {

            // Supprimer les anciennes réservations
            DB::table('reservations')->delete();
$this->call([
    CarsSeeder::class,
]);
            // Supprimer les anciennes voitures
            DB::table('cars')->delete();

            $cars = [
                [
                    'name' => 'Dacia Logan',
                    'category' => 'Berline',
                    'description' => 'Une voiture confortable et économique, idéale pour les déplacements au Maroc.',
                    'price_per_day' => 230,
                    'seats' => 5,
                    'transmission' => 'Manuelle',
                    'fuel' => 'Diesel',
                    'image' => 'cars/dacia-logan.jpg',
                    'is_available' => true,
                ],
                [
                    'name' => 'Dacia Sandero',
                    'category' => 'Citadine',
                    'description' => 'Une citadine pratique et économique pour la ville.',
                    'price_per_day' => 220,
                    'seats' => 5,
                    'transmission' => 'Manuelle',
                    'fuel' => 'Essence',
                    'image' => 'cars/dacia-sandero.jpg',
                    'is_available' => true,
                ],
                [
                    'name' => 'Dacia Duster',
                    'category' => 'SUV',
                    'description' => 'Un SUV spacieux et confortable pour les longs trajets.',
                    'price_per_day' => 400,
                    'seats' => 5,
                    'transmission' => 'Manuelle',
                    'fuel' => 'Diesel',
                    'image' => 'cars/dacia-duster.jpg',
                    'is_available' => true,
                ],
                [
                    'name' => 'Renault Clio',
                    'category' => 'Citadine',
                    'description' => 'Une voiture moderne et agréable à conduire.',
                    'price_per_day' => 280,
                    'seats' => 5,
                    'transmission' => 'Manuelle',
                    'fuel' => 'Diesel',
                    'image' => 'cars/renault-clio.jpg',
                    'is_available' => true,
                ],
                [
                    'name' => 'Renault Express',
                    'category' => 'Utilitaire',
                    'description' => 'Un véhicule pratique pour le transport et les déplacements professionnels.',
                    'price_per_day' => 300,
                    'seats' => 5,
                    'transmission' => 'Manuelle',
                    'fuel' => 'Diesel',
                    'image' => 'cars/renault-express.jpg',
                    'is_available' => true,
                ],
                [
                    'name' => 'Peugeot 208',
                    'category' => 'Citadine',
                    'description' => 'Une citadine élégante avec un intérieur moderne.',
                    'price_per_day' => 280,
                    'seats' => 5,
                    'transmission' => 'Manuelle',
                    'fuel' => 'Essence',
                    'image' => 'cars/peugeot-208.jpg',
                    'is_available' => true,
                ],
                [
                    'name' => 'Peugeot 2008',
                    'category' => 'SUV',
                    'description' => 'Un SUV compact, confortable et polyvalent.',
                    'price_per_day' => 400,
                    'seats' => 5,
                    'transmission' => 'Automatique',
                    'fuel' => 'Essence',
                    'image' => 'cars/peugeot-2008.jpg',
                    'is_available' => true,
                ],
                [
                    'name' => 'Hyundai i10',
                    'category' => 'Citadine',
                    'description' => 'Une petite voiture idéale pour circuler en ville.',
                    'price_per_day' => 220,
                    'seats' => 5,
                    'transmission' => 'Manuelle',
                    'fuel' => 'Essence',
                    'image' => 'cars/hyundai-i10.jpg',
                    'is_available' => true,
                ],
                [
                    'name' => 'Hyundai Accent',
                    'category' => 'Berline',
                    'description' => 'Une berline confortable pour les trajets quotidiens.',
                    'price_per_day' => 280,
                    'seats' => 5,
                    'transmission' => 'Manuelle',
                    'fuel' => 'Diesel',
                    'image' => 'cars/hyundai-accent.jpg',
                    'is_available' => true,
                ],
                [
                    'name' => 'Kia Picanto',
                    'category' => 'Citadine',
                    'description' => 'Une voiture compacte, économique et facile à stationner.',
                    'price_per_day' => 220,
                    'seats' => 5,
                    'transmission' => 'Manuelle',
                    'fuel' => 'Essence',
                    'image' => 'cars/kia-picanto.jpg',
                    'is_available' => true,
                ],
                [
                    'name' => 'Toyota Yaris',
                    'category' => 'Citadine',
                    'description' => 'Une citadine fiable et confortable.',
                    'price_per_day' => 300,
                    'seats' => 5,
                    'transmission' => 'Automatique',
                    'fuel' => 'Essence',
                    'image' => 'cars/toyota-yaris.jpg',
                    'is_available' => true,
                ],
                [
                    'name' => 'Volkswagen Golf',
                    'category' => 'Berline',
                    'description' => 'Une voiture élégante et confortable pour tous vos déplacements.',
                    'price_per_day' => 350,
                    'seats' => 5,
                    'transmission' => 'Manuelle',
                    'fuel' => 'Diesel',
                    'image' => 'cars/volkswagen-golf.jpg',
                    'is_available' => true,
                ],
            ];

            foreach ($cars as $car) {
                $car['created_at'] = now();
                $car['updated_at'] = now();
            }

            DB::table('cars')->insert($cars);
        });
    }
}