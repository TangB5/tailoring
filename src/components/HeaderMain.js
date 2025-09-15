import 'primeicons/primeicons.css';


export default function HeaderMain() {
    return (
        <div className="border-b  border-text/10 w-full">
            <div className="py-4  max-w-7xl mx-auto sm:flex justify-between items-center container">
                <div className="font-bold text-2xl text-center pb-4 sm:pb-0">
                    G&S new look
                </div>
                <div className="w-full sm:w-[300px] relative md:w-[70%]">
                    <input type="text" placeholder="Search for products, brands and more"  className='w-full p-2 px-4 outline-none border border-text/25 rounded-md'/>

                    <i className="pi pi-search text-xl absolute top-0 right-0 mt-3 mr-3"></i>
                </div>
                <div className="md:flex gap-4 items-center hidden">
                    <div className="">
                        <i className="pi pi-user text-2xl "></i>
                    </div>
                    <div className="relative">
                        <i className="pi pi-heart text-2xl"></i>
                        <div className="bg-primary rounded-full absolute top-0 right-0 w-4 h-4 text-[10px] text-background grid place-items-center translate-x-2 -translate-y-2">0</div>
                    </div>
                    <div className="relative">
                        <i className="pi pi-shopping-cart text-2xl"></i>
                        <div className="bg-primary rounded-full absolute top-0 right-0 w-4 h-4 text-[10px] text-background grid place-items-center translate-x-2 -translate-y-2">0</div>
                    </div>
                </div>

            </div>
        </div>
    );
}