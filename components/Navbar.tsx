import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { auth, signIn, signOut } from '../app/auth'
import { BadgePlusIcon, LogOut } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@radix-ui/react-avatar'

const Navbar = async () => {
    const session = await auth();

  return (
    <header className='px-5 py-3 bg-wite shadow-sm font-work-sans'>
        <nav className='flex justify-between items-center'>
            <Link href="/" className='flex flex-row justify-between gap-5'>
                <Image src="/logo.png" alt="Logo" width={148} height={30} />
            </Link>

            <div className='flex items-center gap-5 text-black'>
                {session && session.user ? (
                    <>
                        <Link href="/startup/create" >
                            <span className='max-sm:hidden'>Create</span>
                            <BadgePlusIcon className='size-6 sm:hidden' />
                        </Link>
                        <form className='bg-black text-white px-4 py-2 rounded cursor-pointer' action={async () => {
                            "use server"
                            await signOut({ redirectTo: "/" })
                        }}>
                            <button className='cursor-pointer' type="submit">
                                <span className='max-sm:hidden'>Logout</span>
                                <LogOut className='size-6 sm:hidden text-red-500' />
                            </button>
                        </form>
                        <Link href={`/user/${session?.id}`}>
                            <Avatar className='size-10'>
                                <AvatarImage className='size-15 rounded-full' src={session?.user?.image || ""} alt={session?.user?.name || ""} />
                                <AvatarFallback>AV</AvatarFallback>
                            </Avatar>
                        </Link>
                    </>
                ) : (
                    <form className='bg-black text-white px-4 py-2 rounded cursor-pointer' action={async () => {
                        "use server"
                        await signIn('github')
                        }}>
                        <button type="submit">Login with GitHub</button>
                    </form>
                )}
            </div>
        </nav>
    </header>
  )
}

export default Navbar