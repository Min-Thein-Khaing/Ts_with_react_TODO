
import { ReactNode } from "react";
import { HTMLAttributes } from "react";
import { ButtonHTMLAttributes } from "react";


export type ContainerProps = {
    children : ReactNode,
    className ?: string

} & HTMLAttributes<HTMLDivElement>

export type ButtonTypes = "plain"|"outline"|"primary"

export type ButtonProps = {
    variant ?: ButtonTypes,
    children : ReactNode,
    className ?: string,
    onClick ?: () => void
} & ButtonHTMLAttributes<HTMLButtonElement>

export type TaskProps = {
    id: number,
    title: string,
    completed: boolean
}
export type TaskItemProps = Array<TaskProps>