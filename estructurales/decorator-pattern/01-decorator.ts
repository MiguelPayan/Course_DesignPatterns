/**
 * ! Patrón decorador
 * Es un patrón de diseño estructural que permite añadir
 * funcionalidades a objetos, colocando estos objetos dentro de
 * objetos encapsuladores especiales que contienen estas funcionalidades.
 *
 * No confundirlo con los decoradores de TypeScript que son anotaciones.
 *
 * * Es útil cuando necesitas añadir funcionalidades a objetos
 *  * de manera dinámica y flexible.
 *
 * https://refactoring.guru/es/design-patterns/decorator
 */

import { COLORS } from "../../helpers/colors.ts";

interface Notificacion{
    send(message:string): void;
}

class BasicNotification implements Notificacion{
    send(message: string): void {
        console.log(`Enviando notificacion basica: %c${message}`,COLORS.gray);
    }
}

//Clase decoradora
abstract class NotificationDecorator implements Notificacion{
    protected notification: Notificacion;
    

    constructor(notification: Notificacion){
        this.notification = notification;
    }

    send(message: string): void {
        this.notification.send(message);
    }
}

// Crear diferentes decoradores

class EmailDecorator extends NotificationDecorator{
    private sendEmail(message: string){
        console.log(`Enviando E-mail: %c${message}`,COLORS.blue);
    }

    override send(message: string): void {
        super.send(message);
        this.sendEmail(message);
    }
}

class SMSDecorator extends NotificationDecorator{
    private sendSMS(message: string){
        console.log(`Enviando SMS: %c${message}`,COLORS.yellow);
    }

    override send(message: string): void {
        super.send(message);
        this.sendSMS(message);
    }
}

function main2(){
    let notification: Notificacion = new BasicNotification();

    notification = new EmailDecorator(notification);
    notification = new SMSDecorator(notification);

    notification.send('Alerta de sistema!')


}

main2();