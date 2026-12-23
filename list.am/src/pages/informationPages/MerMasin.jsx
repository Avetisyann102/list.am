import React from "react";

export default function MerMasin() {
  return (
    <div className="max-w-287,5 mx-auto flex flex-col md:flex-row gap-0 p-5">
      <div className="w-full md:w-[70%] pr-10">
        <p className="text-sm text-gray-500 mb-5">
          <a className="hover:text-blue-500" href="/">
            Գլխավոր
          </a>
          　›　
          <a className="hover:text-blue-500" href="/information">
            Տեղեկանք
          </a>
          　›　Ընդհանուր տեղեկություններ
        </p>
        <h1 className="text-3xl font-bold mb-6">Մեր մասին</h1>
        <p className="text-base leading-7 mb-5">
          List.am–ը հիմնադրվել է 2005թ.-ին, մեր հայրենակիցներին առցանց հարթակի
          միջոցով գնելու և վաճառելու հնարավորություն ընձեռելու նպատակով: Այսօր
          այն հանդիսանում է ոչ միայն առցանց առևտրի առաջատար հարթակ, այլև
          ամենախոշոր կայքը Հայաստանում:
        </p>
        <p className="text-base leading-7 mb-5">
          List.am–ը հնարավորություն կտա ձեզ կապ հաստատել սպառողների լայն լսարանի
          հետ ինչպես Հայաստանում, այնպես էլ նրա սահմաններից դուրս:
        </p>
        <p className="text-base leading-7 mb-5">
          List.am–ի օգնությամբ դուք կարող եք գնել, վարձակալել և վաճառել
          տարատեսակ ապրանքներ և ցանկացած անշարժ գույք, առաջարկել և գտնել
          աշխատանք, ինչպես նաև մի շարք այլ ծառայություններ:
        </p>
        <p className="text-base leading-7 mb-5">
          Բիզնես գործունեություն ծավալող օգտատերերի համար, List.am-ի հարթակը
          հնարավորություն է ընձեռում լավագույնս ցուցադրել իրենց ապրանքատեսականին
          և խթանում է վերջիններիս բիզնեսի զարգացումը:
        </p>
        <p className="text-base leading-7 mb-5">
          Մենք մեր առաքելությունն ենք համարում` օգնել մեր հայրենակիցներին գտնել
          այն, ինչ փնտրում են, վաճառել այն, ինչ ցանկանում են և այդ ամենը
          միավորել մեկ հարթակում` բարելավելով Ձեր կենցաղը:
        </p>
      </div>
      <div className="hidden md:block w-[30%] border-l border-gray-200 pl-5">
        <a href="/information">
          <h2 className="text-gray-500 font-bold cursor-pointer hover:text-blue-600">
            Տեղեկանք
          </h2>
        </a>

        <p className="text-lg font-bold text-black mb-5">Մեր մասին</p>

        <a href="/hajaxakiTrvoxHarcer.jsx">
          <h2 className="text-gray-500 font-bold cursor-pointer hover:text-blue-600">
            Հաճախակի տրվող հարցեր
          </h2>
        </a>

        <a href="/haytararutyunneriHraparakmanKanonner.jsx">
          <h2 className="text-gray-500 font-bold cursor-pointer hover:text-blue-600">
            Հայտարարությունների հրապարակման կանոններ
          </h2>
        </a>

        <a href="/ogtagorcmanPaymanner.jsx">
          <h2 className="text-gray-500 font-bold cursor-pointer hover:text-blue-600">
            Օգտագործման պայմաններ
          </h2>
        </a>

        <a href="/gaxtniutyanQaxaqakanutyun.jsx">
          <h2 className="text-gray-500 font-bold cursor-pointer hover:text-blue-600">
            Գաղտնիության քաղաքականություն
          </h2>
        </a>
      </div>
    </div>
  );
}
