"use client";

import Link from "next/link";
import Image from "next/image";

export default function ExploreBtn() {
    return (
        <button type="button" id="explore-btn" className="mt-7 mx-auto" onClick={()=> console.log("Clicked")}>
            <Link href="#events">
                ExploreBtn
                <Image src="/icons/arrow-down.svg" alt="arrow-down" width={24} height={24}/>
            </Link>
        </button>
    )
}