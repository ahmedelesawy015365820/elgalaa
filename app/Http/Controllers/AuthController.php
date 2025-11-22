<?php

namespace App\Http\Controllers;

use App\Http\Requests\Admin\LoginRequest;
use App\Http\Resources\Dashboard\AdminResource;
use App\Http\Resources\Dashboard\PermissionResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{

    public function login(LoginRequest $request)
    {
        $credentials = $request->only("email", "password");

        if ($token = Auth::guard('user_api')->attempt($credentials)) {

            $user = Auth::guard('user_api')->user();

            if($user->status == 1){
                return responseJson($this->respondWithToken($token),'Data exited successfully',200);
            }else{
                return responseJson(null,__('translation.The provided credentials do not match our records'),404);
            }
        }else{
            return responseJson(null,__('translation.The provided credentials do not match our records'),404);
        }

    }

    // create token
    protected function respondWithToken($token)
    {
        return [
            'access_token' => $token,
            'token_type' => 'bearer',
            'user' => new AdminResource(auth()->guard('user_api')->user()),
            'permission' =>  PermissionResource::collection((auth()->guard('user_api')->user()->getAllPermissions()))
        ];

    }

    public function authorizeUser()
    {
        $user = auth()->guard('user_api')->check();

        if($user){
            $permission = PermissionResource::collection((auth()->guard('user_api')->user()->getAllPermissions()));
            return responseJson(['permission'=> $permission,'user'=>new AdminResource(auth()->guard('user_api')->user())],'Data exited successfully',200);
        }else{
            return responseJson([],'',404);
        }
    }

    public function logout(Request $request)
    {
        auth()->guard('user_api')->logout();
        return responseJson([],'Admin successfully signed out',200);
    }

}
