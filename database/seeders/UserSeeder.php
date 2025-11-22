<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        $user = User::firstOrCreate([
            'email' => 'admin@admin.com',
        ],[
            'name' => 'Super Admin',
            'email' => 'admin@admin.com',
            'phone' => '',
            'password' => Hash::make('123123123'),
            'email_verified_at' => now(),
        ]);
        $user->roles()->detach();
        $user->permissions()->detach();
        
        // Assign admin role using Spatie's role assignment
        $role = Role::updateOrCreate(['name' => 'SuperAdmin'], [
            'name' => 'SuperAdmin',
        ]);
        $permissions = Permission::pluck('id','id')->all();
        $role->syncPermissions($permissions);
        $user->assignRole([$role->id]);
     }
}
