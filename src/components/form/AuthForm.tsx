'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

type AuthFormProps = {
  mode: 'sign-in' | 'sign-up';
};

export function AuthForm({ mode }: AuthFormProps) {
  // Tạo schema động dựa vào mode
  const schema = z
    .object({
      username: z.string().min(3, 'Username phải có ít nhất 3 ký tự'),
      password: z.string().min(6, 'Mật khẩu tối thiểu 6 ký tự'),
      confirmPassword: mode === 'sign-up' ? z.string() : z.string().optional(),
    })
    .refine(
      (data) =>
        mode === 'sign-up' ? data.password === data.confirmPassword : true,
      {
        message: 'Mật khẩu xác nhận không khớp',
        path: ['confirmPassword'],
      },
    );

  type AuthValues = z.infer<typeof schema>;

  const form = useForm<AuthValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },
  });

  function onSubmit(values: AuthValues) {
    console.log('✅ Auth data:', values);
    if (mode === 'sign-in') {
      // Gọi API sign-in -> set cookie -> lưu user vào zustand
    } else {
      // Gọi API sign-up -> chuyển hướng sang sign-in
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        {/* Username */}
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Nhập username" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Password */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mật khẩu</FormLabel>
              <FormControl>
                <Input placeholder="Nhập mật khẩu" type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Confirm Password chỉ hiện khi đăng ký */}
        {mode === 'sign-up' && (
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Xác nhận mật khẩu</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Nhập lại mật khẩu"
                    type="password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {/* Submit Button */}
        <Button type="submit" className="w-full">
          {mode === 'sign-in' ? 'Đăng nhập' : 'Đăng ký'}
        </Button>

        {/* Link chuyển trang */}
        <p className="text-center text-sm text-muted-foreground">
          {mode === 'sign-in'
            ? 'Bạn chưa có mật khẩu?'
            : 'Bạn đã có tài khoản?'}{' '}
          <Button variant="link" className="p-0 text-primary" asChild>
            <Link href={mode === 'sign-in' ? '/sign-up' : '/sign-in'}>
              {mode === 'sign-in' ? 'Đăng ký ngay' : 'Đăng nhập'}
            </Link>
          </Button>
        </p>
      </form>
    </Form>
  );
}
