import { StaticImageData } from "next/image";

export interface InfoBlockProps {
    id: number;
    title: string;
    description: string;
    image: StaticImageData;
}