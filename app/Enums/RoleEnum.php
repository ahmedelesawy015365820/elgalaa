<?php

namespace App\Enums;

enum RoleEnum: string
{
    case ADMIN = 'admin';
    case STAFF = 'staff';
    case CLIENT = 'client';
    case LABORATORIES = 'laboratories';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
    
}
