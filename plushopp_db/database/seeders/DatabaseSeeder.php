<?php

namespace Database\Seeders;

use App\Models\Pluss;
use App\Models\PlussTipus;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $macko   = PlussTipus::create(['tipus' => 'Mackó']);
        $tehen  = PlussTipus::create(['tipus' => 'Tehén']);
        $sarkany   = PlussTipus::create(['tipus' => 'Sárkány']);
        $meh = PlussTipus::create(['tipus' => 'Méhecske']);
        $galamb = PlussTipus::create(['tipus' => 'Galamb']);
        $tyuk = PlussTipus::create(['tipus' => 'Tyúk']);
        $dino = PlussTipus::create(['tipus' => 'Dinó']);
        $beka = PlussTipus::create(['tipus' => 'Béka']);
        $cica = PlussTipus::create(['tipus' => 'Cica']);
        $kacsa = PlussTipus::create(['tipus' => 'Kacsa']);
        $malac = PlussTipus::create(['tipus' => 'Malac']);

        

        Pluss::create(['nev' => 'Barna Berci',   'szuletesidatum' => '2022-03-14', 'pluss_tipus_id' => $macko->id]);
        Pluss::create(['nev' => 'Mézes Mackó',   'szuletesidatum' => '2023-11-02', 'pluss_tipus_id' => $tehen->id]);
        Pluss::create(['nev' => 'Hópihe',        'szuletesidatum' => '2021-12-24', 'pluss_tipus_id' => $sarkany->id]);
        Pluss::create(['nev' => 'Cuki Füles',    'szuletesidatum' => '2024-04-05', 'pluss_tipus_id' => $meh->id]);
        Pluss::create(['nev' => 'Bodri',         'szuletesidatum' => '2020-06-20', 'pluss_tipus_id' => $galamb->id]);
        Pluss::create(['nev' => 'Loki',          'szuletesidatum' => '2025-01-15', 'pluss_tipus_id' => $tyuk->id]);
        Pluss::create(['nev' => 'Szivárvány',    'szuletesidatum' => '2026-04-06', 'pluss_tipus_id' => $dino->id]);
        Pluss::create(['nev' => 'Szivárvány',    'szuletesidatum' => '2025-12-27', 'pluss_tipus_id' => $beka->id]);
        Pluss::create(['nev' => 'Szivárvány',    'szuletesidatum' => '2026-11-11', 'pluss_tipus_id' => $cica->id]);
        Pluss::create(['nev' => 'Szivárvány',    'szuletesidatum' => '2022-03-16', 'pluss_tipus_id' => $cica->id]);
        Pluss::create(['nev' => 'Szivárvány',    'szuletesidatum' => '2024-09-25', 'pluss_tipus_id' => $kacsa->id]);
        Pluss::create(['nev' => 'Áfonya',        'szuletesidatum' => '2022-02-22', 'pluss_tipus_id' => $malac->id]);
    }
}
