import { Routes } from '@angular/router';
import { HomeComponent } from './components/router/home/home.component';
import { AboutusComponent } from './components/router/aboutus/aboutus.component';
import { ContactusComponent } from './components/router/contactus/contactus.component';
import { InterpolationComponent } from './components/databinding/interpolation/interpolation.component';
import { EventhandlingComponent } from './components/databinding/eventhandling/eventhandling.component';
import { TaskComponent } from './components/task/task.component';
import { AlldaytaskComponent } from './components/alldaytask/alldaytask.component';
import { DirectivesComponent } from './components/directives/directives.component';
import { DirectiveTaskComponent } from './components/directives/directive-task/directive-task.component';
import { ParentComponent } from './components/Parent-chield-communication/parent/parent.component';
import { ServicesExampleComponent } from './components/services-example/services-example.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home', component: HomeComponent
    },
    {
        path: 'aboutus', component: AboutusComponent
    },
    {
        path: 'contactus', component: ContactusComponent
    },
    {
        path: 'interpolation', component: InterpolationComponent
    },
    {
        path: 'eventhandling', component: EventhandlingComponent
    },
    {
        path: 'task', component: TaskComponent
    },
    {
        path: 'alldaytask', component: AlldaytaskComponent
    },
    {
        path: 'directives', component: DirectivesComponent
    },
    {
        path: 'directivestask', component: DirectiveTaskComponent
    },
    {
        path: 'parent', component: ParentComponent
    },
    {
        path: 'serviceexample', component: ServicesExampleComponent
    }
];
