import { Directive, ElementRef, inject, input } from "@angular/core";
import { LogDirective } from "./log.directive";

@Directive({
    selector:'[appSafeLink]',
    standalone:true,
    host:{
        '(click)':'onConfirmLeavePage($event)'
    },
    hostDirectives:[LogDirective]

})
export class SafeLinkDirective{

    queryparam=input('myapp',{'alias':'appSafeLink'})
    
    private hostElementRef=inject<ElementRef<HTMLAnchorElement>>(ElementRef);


    constructor(){
    console.log('SafeLink Directive is added')
}

onConfirmLeavePage(event:MouseEvent){

console.log("Do you want to leave the app?")
const wantstoLeave=window.confirm('Do you want to leave the app?');

if(wantstoLeave){
    const address:string=this.hostElementRef.nativeElement.href;
    this.hostElementRef.nativeElement.href= address+'?from='+this.queryparam()
return;
}

event.preventDefault()
}
}