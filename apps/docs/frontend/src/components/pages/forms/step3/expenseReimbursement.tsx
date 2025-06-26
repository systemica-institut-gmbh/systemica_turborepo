import { FormContext } from "@context/forms.context";
import { useContext } from "react";
import { ExpenseReimbursementData } from "@app-types/forms";
import Image from "next/image";

const ExpenseReimbursement = ({ todaysDate }: { todaysDate: string }) => {
  const { state } = useContext(FormContext);
  const expenseReimbursement = (state?.stepAll as ExpenseReimbursementData) || {};
  const date = new Date();
  return (
    <>
      <div className="content pb0">
        <div className="tworowpa toppaimp">
          <table className="tworowpart vertoptd">
            <tbody>
              <tr>
                <td className="auslagenerstattungsbeleg-pre w67">Auslagenerstattungsbeleg</td>
                <td className="systemica-header-logo hidden md:table-cell">
                  <a href="https://systemica-institut.de/">
                    <Image
                      src="data:image/png;base64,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"
                      alt="Systemica Docs"
                    />
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="tworowpa">
          <table className="tworowpart vertoptd">
            <tbody>
              <tr>
                <td className="w67">
                  <div>
                    <div className="objecpa2">
                      <div className="angaben" style={{ paddingTop: "10px" }}>
                        Persönliche Angaben
                      </div>
                      <div className="invoinum c6f7680">
                        <div className="headerLeftText">
                          {expenseReimbursement?.title} {expenseReimbursement?.firstName} {expenseReimbursement?.lastName}
                          <br />
                          {expenseReimbursement?.streetAndHouseNumber}
                          <br />
                          {expenseReimbursement?.postalCode} {expenseReimbursement?.city}
                          <br />
                          {expenseReimbursement?.country}
                          <br />
                          {expenseReimbursement?.phoneNumber}
                          <br />
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="font8c drkgrecol" style={{ paddingTop: "12px" }}>
                    Systemisch-integrative Psychotherapie
                    <div className="invoinum font8c">
                      <div className="smbma">
                        Anerkannte Ausbildungsstätte nach § 6 des
                        <br />
                        Psychotherapeutengesetzes
                      </div>
                    </div>
                  </div>

                  <div className="datepaim">{todaysDate}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="tworowpa">
          <div className="flex justify-between">
            <table className="auslagenerstat">
              <tbody>
                <tr>
                  <td>
                    <span className="angaben">Auslagenerstattungsbelegnummer</span>
                  </td>
                  <td className="pl20">
                    <span className="invoinum c6f7680">
                      {"AB" +
                        date.getDate().toString().padStart(2, "0") +
                        (date.getMonth() + 1).toString().padStart(2, "0") +
                        date.getFullYear().toString().slice(-2) +
                        "XX"}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span className="angaben">IBAN</span>
                  </td>
                  <td className="pl20">
                    <span className="invoinum c6f7680">{expenseReimbursement?.iban}</span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span className="angaben">Gesamtbetrag nach Abzüge</span>
                  </td>
                  <td className="pl20">
                    <span className="angaben">{expenseReimbursement?.totalAmount} €</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <Image
              alt="Systemica Docs"
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsCAYAAAB5fY51AAAAAklEQVR4AewaftIAAAwiSURBVO3BwZErUY5lwZuw1Alb7CEv9thCquwvQLwZC1Y0SVQf95+/fwQAC5gAYAkTACxhAoAlTACwhAkAljABwBImAFjCBABLmABgCRMALGECgCVMALCECQCWMAHAEiYAWMIEAEuYAGAJEwAsYQKAJUwAsIQJAJYwAcASJgBYwgQAS5gAYAkTACzxqzfySG01XXoXj9Q7TJfu8kjh/2+6dJdHaqvp0juYAGAJEwAsYQKAJUwAsIQJAJYwAcASv/oS06VP80i9wiN113TpSdOljaZLJx6pk+nSkzxST/JIXZkuvWK69GkeqU8zAcASJgBYwgQAS5gAYAkTACxhAoAlfrWAR+pJ06UnTZeueKSeNF068Uh92nTpLo/UyXTpxCN113TpSdOlE4/UO3iknjRd+mYmAFjCBABLmABgCRMALGECgCV+hf8K06UTj9Rd06UrHqlXeKSuTJdeMV264pE68UidTJfu8kjhvUwAsIQJAJYwAcASJgBYwgQAS5gAYIlf4T/mkboyXXrFdOmKR+pdPFJXpksnHqmT6dIVj9TJdOnEI3VluvQkj9TJdAnvZQKAJUwAsIQJAJYwAcASJgBYwgQAS/xqgenSN5suvcN06Ukeqbs8UifTpSd5pE6mS1c8UifTpROP1JXp0olH6mS69A7Tpf9LTACwhAkAljABwBImAFjCBABL/OpLeKS28khdmS6deKROpktXPFIn06UTj9SV6dKJR+rKdOnEI3UyXbprunTikboyXTrxSJ1Ml654pE6mSyceqSvTpVd4pCCZAGAJEwAsYQKAJUwAsIQJAJYwAcASP3//CP8rPFIn06UTj9SV6dIrPFJ3TZeueKS2mi6deKSeNF3C80wAsIQJAJYwAcASJgBYwgQAS5gAYImfv3/0Jh6pk+nSiUfqynTpxCN1Ml264pE6mS49ySP1LtOlb+WROpkuPckjdTJdepJH6sp06UkeqZPp0l0eqZPp0qeZAGAJEwAsYQKAJUwAsIQJAJb41RtNl048UifTpSseqSdNl95lunSXR+oVHqm7pktXPFIn06UTj9SV6dJWHqmT6dIVj9TJdOnEI3VlunTikfpvYwKAJUwAsIQJAJYwAcASJgBYwgQAS/z8/aM38UidTJc+zSN1Ml068Ui9w3TpxCN1Ml36NI/UXdOlE4/UlenSiUfqZLp0xSP1pOnSiUdqq+nSO5gAYAkTACxhAoAlTACwhAkAljABwBK/+hIeqSdNl+6aLp14pE6mS1c8UifTpbs8UifTpROP1F3TpU/zSH2z6dKTpksnHqkr06UTj9TJdOkuj9SnmQBgCRMALGECgCVMALCECQCW+NUbTZe+gUfqSR6pK9OlE4/UXdOlE4/UyXTpLo/UlenSiUfqZLp0xSN1Ml160nTpxCP1JI/UlenSiUfqXTxSV6ZL38wEAEuYAGAJEwAsYQKAJUwAsIQJAJb4+ftHX8AjdTJdussjddd06cQj9aTp0rt4pO6aLl3xSJ1Mlz7NI/WK6dI7eKROpksnHqkr06UneaReMV16BxMALGECgCVMALCECQCWMAHAEiYAWOJXi3mkTqZLd3mkXjFd+jSP1Ml06YpH6q7p0olH6q7p0olH6q7p0olH6i6P1Ml06cQjdWW6dOKROpkuPckjdWW6dOKR+jQTACxhAoAlTACwhAkAljABwBI/f//oTTxSJ9OluzxSr5gu3eWRetJ06S6P1Ml06S6P1Ml06YpH6mS6dOKRetJ06YpH6mS69M08Uu8yXbrikTqZLn2aCQCWMAHAEiYAWMIEAEuYAGAJEwAs8as3mi69wiP1JI/UXdOlE4/UXR6pT5sunXikrkyXTjxSJ9OlKx6pd/FIfdp06RXTpSseqZPp0olH6sp06ZuZAGAJEwAsYQKAJUwAsIQJAJb4+ftHX8AjdTJduuKRetJ06cQj9aTp0olH6sp06RUeqXeYLn2aR+pJ06UTj9TJdOlJHqkr06UTj9TJdOmKR+pkuvRpJgBYwgQAS5gAYAkTACxhAoAlTACwxK++xHTpxCN1Zbp04pE6mS5d8UidTJdOPFJXpkuvmC59q+nSiUfqZLr0adOlE4/UN5suXfFIvcIjdZdH6mS69A4mAFjCBABLmABgCRMALGECgCVMALDEr97II/WK6dIVj9TJdOnEI3VluvSK6dIVj9TJdOnEI3XXdOmu6dKJR+qKR+obeKTu8kg9abp0l0fqFdOlK9OlE4/UyXTpikfqm5kAYAkTACxhAoAlTACwhAkAlvjVYtOlE4/UyXTpikfqZLr0LtOlKx6pV0yXrnikTqZLd3mknuSROpku3eWRussjdTJdOvFIvYNH6hUeqSvTpROP1KeZAGAJEwAsYQKAJUwAsIQJAJYwAcASv/oS06V38UhdmS6deKTumi69wiN1Zbr0Co/UlenSk6ZLW02X7vJInUyXnuSRujJdOvFI3eWR+mYmAFjCBABLmABgCRMALGECgCVMALDEz98/+gIeqbumSyceqSdNl+7ySL1iunTFI/WK6dIVj9TJdOmKR+pkunTikboyXTrxSH2z6dKJR+rTpkt3eaROpkufZgKAJUwAsIQJAJYwAcASJgBY4ufvH72JR+pkuvQuHqkr06UTj9TJdOmbeaSeMl16hUfqSdOluzxSJ9OluzxSnzZdOvFInUyXNjIBwBImAFjCBABLmABgCRMALGECgCV+9UbTpSd5pE6mS3d5pE6mS+/ikXrSdOnTpktXPFIn06UTj9STPFJ3TZfu8kidTJfw/2YCgCVMALCECQCWMAHAEiYAWMIEAEv86kt4pO6aLr1iuvQkj9SV6dKJR+pkunTFI3UyXbrLI3UyXbrikTqZLp14pK5Ml048UifTpbs8UifTpbs8UifTpbs8Uk+aLt3lkTqZLn2aCQCWMAHAEiYAWMIEAEuYAGCJn79/9CYeqZPp0pM8UifTpSseqVdMl654pE6mSyceqSvTpROP1Ml06f8Kj9QrpktXPFKvmC7d5ZF60nTpxCP1pOnSO5gAYAkTACxhAoAlTACwhAkAljABwBI/f//oC3ikTqZLd3mk7pounXikTqZLT/JIfdp06S6P1F3TpVd4pK5Ml048Uk+aLj3JI3UyXXoHj9QrpkvvYAKAJUwAsIQJAJYwAcASJgBYwgQAS/z8/aM38UidTJfexSP1zaZL38oj9Yrp0n8bj9Q3my6deKTumi59mgkAljABwBImAFjCBABLmABgiZ+/f4T/iEfqSdOlJ3mkvtV06cQjdTJduuKResV06YpH6mS6dOKRujJdepJH6hXTpbs8UifTpXcwAcASJgBYwgQAS5gAYAkTACxhAoAlfvVGHqmtpksn06UrHqlXeKTumi6dTJeueKROpkt3eaSeNF16F4/Up3mkTqZLd02XTjxSV6ZLJ9OlTzMBwBImAFjCBABLmABgCRMALGECgCV+9SWmS5/mkXqX6dKJR+ouj9TJdOkpHqmtpksnHqkr06V3mS49ySN1Ml3ayAQAS5gAYAkTACxhAoAlTACwxK8W8Eg9abr0JI/UlenSK6ZLd3mkTjxSd3mkrkyXTjxSJ9OlKx6pd/FInUyX3sEj9c08Uq+YLr2DCQCWMAHAEiYAWMIEAEuYAGAJEwAs8Sv8x6ZLVzxSr5guXfFInUyXTjxST/FIPWm69C4eqU+bLj3JI/Uu06VPMwHAEiYAWMIEAEuYAGAJEwAsYQKAJX6F/5hH6sp06cQj9S7TpSseqbumS6/wSF2ZLj3JI7WVR+pkuvQkj9SV6dKJR+pkuvQOJgBYwgQAS5gAYAkTACxhAoAlfrXAdOmbTZee5JG6yyN113TpxCN1l0fqLo/UyXTpxCN1Zbp04pF6kkfqXTxSV6ZLT/JInUyXPs0EAEuYAGAJEwAsYQKAJUwAsIQJAJb41ZfwSG3lkbpruvQkj9TJdOmKR+pdpktPmi7dNV068UhdmS49ySN1Ml26yyN1Ml068Ujd5ZE6mS69gwkAljABwBImAFjCBABLmABgCRMALPHz948AYAETACxhAoAlTACwhAkAljABwBImAFjCBABLmABgCRMALGECgCVMALCECQCWMAHAEiYAWMIEAEuYAGAJEwAsYQKAJUwAsIQJAJYwAcASJgBYwgQAS5gAYAkTACzxPw/z87gveyGjAAAAAElFTkSuQmCC"
              height="100"
              width="100"
              className="hidden sm:block"
            />
          </div>
          <div className="angaben" style={{ paddingTop: "35px" }}>
            Angaben zum Grund der Auslage(n) und Beschreibung der Belege
          </div>
          <div className="invoinum smtximp7">
            <div className="headerLeftText">{expenseReimbursement?.statement}</div>
          </div>
        </div>
        <div className="tworowpa">
          <div className="objecpa">
            <div className="angaben">Hinweise</div>
            <div className="invoinum c6f7680">
              <div className="headerLeftText">
                Die Erstattung pro Workshop beläuft sich auf ca. 20-25€. Nichterstattungsfähig sind seminarunübliche Verpflegungskosten, wie Alkohol sowie nicht
                erstattbare Nebenkosten wie Pfand.
              </div>
            </div>
            <br />
            <div className="invoinum c6f7680">
              <div className="headerLeftText">
                Die beantragende Person bestätigt, dass die Angaben auf dem Auslagenerstattungsbeleg akkurat und vollständig sind.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default ExpenseReimbursement;
