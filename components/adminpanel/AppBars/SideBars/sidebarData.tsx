import { AiOutlineGitlab } from "react-icons/ai";


export const sideBarData = [
    {
        name:'Dashboard',
        tooltip:'Main Page of admin panel',
        route:'/adminpanel',
        subs:[],
        icon: <AiOutlineGitlab />, // Add icon for Dashboard
        modal: false // Make Dashboard non-modal
    },
    {
        name:'Profile',
        tooltip:'Manage your settings',
        route:'/adminpanel/my-profile',
        subs:[],
        icon: <AiOutlineGitlab />, // Add icon for Profile
        modal: false // Make Profile non-modal
    },
    {
        name:'Users',
        tooltip:'Users Modifications (Tables & actions)',
        route:'/adminpanel/users',
        subs:[
            {
                name:'Users List',
                tooltip:'See all users via table',
                route:'/adminpanel/users/users_list',
                icon: <AiOutlineGitlab />, // Add icon for Users List
                modal: false // Make Users List non-modal
            },
            {
                name:'Add user',
                tooltip:'Add a new user',
                route:'/adminpanel/users/add_user',
                icon: <AiOutlineGitlab />, // Add icon for Add user
                modal: true // Make Add user modal
            },
            {
                name:'users Logs',
                tooltip:'See users inOuts',
                route:'/adminpanel/users/logs',
                icon: <AiOutlineGitlab />, // Add icon for Users Logs
                modal: false // Make Users Logs non-modal
            },
        ],
        icon: '', // No icon for parent Users
        modal: false // Make Users non-modal
    },
    {
        name:'Posts',
        tooltip:'Create, read, update & delete posts',
        route:'/adminpanel/posts',
        subs:[
            {
                name:'Posts List',
                tooltip:'See all posts via table',
                route:'/adminpanel/posts/posts_list',
                icon: <AiOutlineGitlab />, // Add icon for Posts List
                modal: false // Make Posts List non-modal
            },
            {
                name:'Add post',
                tooltip:'Add a new post',
                route:'/adminpanel/posts/add_post',
                icon: <AiOutlineGitlab />, // Add icon for Add post
                modal: true // Make Add post modal
            },
            {
                name:'classification',
                tooltip:'improve posts seo',
                route:'/adminpanel/posts/classification',
                icon: <AiOutlineGitlab />, // Add icon for classification
                modal: false // Make classification non-modal
            },
        ],
        icon: '', // No icon for parent Posts
        modal: false // Make Posts non-modal
    },
    {
        name:'Store',
        tooltip:'Store managements',
        route:'/adminpanel/store',
        subs:[
                {
                    name:'Products List',
                    tooltip:'See all products via table',
                    route:'/adminpanel/products/products_list',
                    icon: <AiOutlineGitlab />, // Add icon for Products List
                    modal: false // Make Products List non-modal
                },
                {
                    name:'Add product',
                    tooltip:'Add a new product',
                    route:'/adminpanel/products/add_product',
                    icon: <AiOutlineGitlab />, // Add icon for Add product
                    modal: true // Make Add product modal
                },
                {
                    name:'Discounts',
                    tooltip:'Manage your discount codes',
                    route:'/adminpanel/products/discounts',
                    icon: <AiOutlineGitlab />, // Add icon for Discounts
                    modal: false // Make Discounts non-modal
                },
                {
                    name:'Guaranties',
                    tooltip:'Manage your Guaranties',
                    route:'/adminpanel/products/Guaranties',
                    icon: <AiOutlineGitlab />, // Add icon for Guaranties
                    modal: false // Make Guaranties non-modal
                },
                {
                    name:'classification',
                    tooltip:'improve products seo',
                    route:'/adminpanel/products/classification',
                    icon: <AiOutlineGitlab />, // Add icon for products classification
                    modal: false // Make products classification non-modal
                },
        ],
        icon: '', // No icon for parent Store
        modal: false // Make Store non-modal
    },
];
